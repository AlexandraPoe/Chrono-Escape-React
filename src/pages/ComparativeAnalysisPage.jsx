import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PageContainer,
  PageHeader,
  PageTitle,
  AnalysisInterface,
  SelectionPanel,
  SelectionCategory,
  SelectionItem,
  ComparisonMatrix,
  MatrixHeader,
  MatrixRow,
  MatrixCell,
  DetailPanel,
  DetailTitle,
  DetailContent
} from '../styles/pages/ComparativeAnalysisPage.styles';

const ComparativeAnalysisPage = () => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedDetail, setSelectedDetail] = useState(null);
  
  const categories = [
    { id: 'revolutions', name: 'Revolutions' },
    { id: 'leaders', name: 'Political Leaders' },
    { id: 'ideologies', name: 'Ideologies' },
    { id: 'empires', name: 'Empires' }
  ];
  
  const items = {
    revolutions: [
      { id: 'french', name: 'French Revolution' },
      { id: 'american', name: 'American Revolution' },
      { id: 'russian', name: 'Russian Revolution' },
      { id: 'industrial', name: 'Industrial Revolution' }
    ],
    leaders: [
      { id: 'napoleon', name: 'Napoleon Bonaparte' },
      { id: 'washington', name: 'George Washington' },
      { id: 'churchill', name: 'Winston Churchill' },
      { id: 'gandhi', name: 'Mahatma Gandhi' }
    ],
    ideologies: [
      { id: 'democracy', name: 'Democracy' },
      { id: 'communism', name: 'Communism' },
      { id: 'fascism', name: 'Fascism' },
      { id: 'capitalism', name: 'Capitalism' }
    ],
    empires: [
      { id: 'roman', name: 'Roman Empire' },
      { id: 'british', name: 'British Empire' },
      { id: 'mongol', name: 'Mongol Empire' },
      { id: 'ottoman', name: 'Ottoman Empire' }
    ]
  };
  
  const criteria = [
    { id: 'causes', name: 'Causes' },
    { id: 'impact', name: 'Global Impact' },
    { id: 'duration', name: 'Duration' },
    { id: 'legacy', name: 'Legacy' }
  ];
  
  const comparisonData = {
    french: {
      causes: 'Social inequality, financial crisis, Enlightenment ideals',
      impact: 'Spread of republican ideas throughout Europe',
      duration: '1789-1799',
      legacy: 'Modern democratic principles, nationalism'
    },
    american: {
      causes: 'Taxation without representation, colonial grievances',
      impact: 'Inspired other independence movements',
      duration: '1765-1783',
      legacy: 'Constitutional democracy, federalism'
    },
    russian: {
      causes: 'World War I, economic hardship, autocratic rule',
      impact: 'Rise of communism as a global force',
      duration: '1917-1923',
      legacy: 'Soviet Union, Cold War tensions'
    },
    industrial: {
      causes: 'Technological innovations, capital accumulation',
      impact: 'Global economic transformation',
      duration: '1760-1840',
      legacy: 'Modern economic systems, urbanization'
    },
    // Additional data would be added for other categories
  };
  
  const handleItemSelect = (item) => {
    if (selectedItems.find(i => i.id === item.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id));
    } else if (selectedItems.length < 3) {
      setSelectedItems([...selectedItems, item]);
    }
  };
  
  const handleCellClick = (item, criterion) => {
    setSelectedDetail({
      item,
      criterion,
      content: comparisonData[item.id]?.[criterion.id] || 'Data not available'
    });
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Comparative Analysis</PageTitle>
      </PageHeader>
      
      <AnalysisInterface>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SelectionPanel>
            <h3>Select Items to Compare (Max 3)</h3>
            
            {categories.map((category) => (
              <SelectionCategory key={category.id}>
                <h4>{category.name}</h4>
                <div className="items-grid">
                  {items[category.id].map((item) => (
                    <SelectionItem
                      key={item.id}
                      className={selectedItems.find(i => i.id === item.id) ? 'selected' : ''}
                      onClick={() => handleItemSelect(item)}
                    >
                      {item.name}
                    </SelectionItem>
                  ))}
                </div>
              </SelectionCategory>
            ))}
          </SelectionPanel>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {selectedItems.length > 0 ? (
            <ComparisonMatrix>
              <MatrixHeader>
                <div className="header-cell"></div>
                {selectedItems.map((item) => (
                  <div key={item.id} className="header-cell">
                    {item.name}
                  </div>
                ))}
              </MatrixHeader>
              
              {criteria.map((criterion) => (
                <MatrixRow key={criterion.id}>
                  <div className="row-header">{criterion.name}</div>
                  {selectedItems.map((item) => (
                    <MatrixCell 
                      key={`${item.id}-${criterion.id}`}
                      onClick={() => handleCellClick(item, criterion)}
                      className={selectedDetail?.item.id === item.id && selectedDetail?.criterion.id === criterion.id ? 'selected' : ''}
                    >
                      {comparisonData[item.id]?.[criterion.id] ? 
                        <span className="has-data">View</span> : 
                        <span className="no-data">N/A</span>
                      }
                    </MatrixCell>
                  ))}
                </MatrixRow>
              ))}
            </ComparisonMatrix>
          ) : (
            <div className="no-selection-message">
              Select items to begin comparison
            </div>
          )}
          
          {selectedDetail && (
            <DetailPanel>
              <DetailTitle>
                {selectedDetail.item.name}: {selectedDetail.criterion.name}
              </DetailTitle>
              <DetailContent>
                {selectedDetail.content}
              </DetailContent>
            </DetailPanel>
          )}
        </motion.div>
      </AnalysisInterface>
    </PageContainer>
  );
};

export default ComparativeAnalysisPage;
