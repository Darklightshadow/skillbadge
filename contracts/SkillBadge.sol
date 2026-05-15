// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SkillBadge {
    struct Badge {
        uint256 id;
        string competence;
        string niveau;
        string apprenantNom;
        string apprenantId;
        address formateurAdresse;
        string formateurNom;
        uint256 dateEmission;
        bool valide;
    }

    uint256 private _badgeCount;
    
    // apprenantId => liste de badges
    mapping(string => Badge[]) private badgesByApprenant;
    
    // tous les badges
    Badge[] private allBadges;

    event BadgeEmis(
        uint256 indexed id,
        string apprenantId,
        string competence,
        string niveau,
        address formateurAdresse
    );

    event BadgeRevoque(uint256 indexed id, string apprenantId);

    function emettreBadge(
        string memory _competence,
        string memory _niveau,
        string memory _apprenantNom,
        string memory _apprenantId,
        string memory _formateurNom
    ) public returns (uint256) {
        _badgeCount++;
        
        Badge memory nouveauBadge = Badge({
            id: _badgeCount,
            competence: _competence,
            niveau: _niveau,
            apprenantNom: _apprenantNom,
            apprenantId: _apprenantId,
            formateurAdresse: msg.sender,
            formateurNom: _formateurNom,
            dateEmission: block.timestamp,
            valide: true
        });

        badgesByApprenant[_apprenantId].push(nouveauBadge);
        allBadges.push(nouveauBadge);

        emit BadgeEmis(_badgeCount, _apprenantId, _competence, _niveau, msg.sender);
        
        return _badgeCount;
    }

    function getBadgesApprenant(string memory _apprenantId) 
        public view returns (Badge[] memory) 
    {
        return badgesByApprenant[_apprenantId];
    }

    function getTotalBadges() public view returns (uint256) {
        return _badgeCount;
    }

    function revoquerBadge(string memory _apprenantId, uint256 _badgeId) public {
        Badge[] storage badges = badgesByApprenant[_apprenantId];
        for (uint256 i = 0; i < badges.length; i++) {
            if (badges[i].id == _badgeId && badges[i].formateurAdresse == msg.sender) {
                badges[i].valide = false;
                emit BadgeRevoque(_badgeId, _apprenantId);
                break;
            }
        }
    }
}