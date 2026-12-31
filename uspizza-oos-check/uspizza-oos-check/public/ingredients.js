// What is inside each menu. Edit here when a recipe changes.
// Each line: tab, menu name, ingredients that are always inside.
(() => {
const STOCK={
'Meat and seafood':[['beefpep','+Beef pepperoni','daging'],['chickpep','+Chicken pepperoni','ayam'],['roll','+Chicken roll','ayam'],['chicken','+Chicken (Classic, Spicy Delite)','ayam'],['chunky','Spicy chunky chicken','ayam'],['bbqchick','BBQ chicken','ayam'],['italchick','Italiano herb chicken','ayam'],['tychick','Tom Yum chicken','ayam tomyam'],['shred','Shredded chicken','ayam'],['duck','+Smoked duck','itik'],['tuna','+Tuna','ikan'],['crab','+Crabmeat stick','ketam'],['shrimp','Shrimp (pasta)','udang']],
'Vegetables and fruit':[['mush','+Mushroom','cendawan'],['onion','+Onion','bawang'],['pepper','+Green pepper','capsicum lada'],['pine','+Pineapple','nanas'],['tomato','+Fresh tomato','tomato'],['cherry','Cherry tomato','tomato'],['durian','Musang King durian','durian'],['pist','Pistachio','']],
'Dough, cheese and pasta':[['dough','Original pizza dough','doh hand tossed crust'],['thin','Thin Crust 2.0','crust'],['mozz','Mozzarella cheese','keju'],['spag','Spaghetti','pasta'],['lasag','Lasagna sheet','pasta']],
'Sauces and seasoning':[['duncan','Duncan sauce','sos tomato'],['itals','Creamy Italiano sauce','sos'],['carb','Carbonara sauce','sos'],['bolo','Chicken bolognese sauce','sos'],['bbq','Hickory BBQ sauce','sos'],['tomyam','Tomyam sauce','sos tom yum'],['mex','Mexicana sauce','sos'],['tartar','Tartar sauce','sos'],['mayo','Mayonnaise (Tuna)','sos'],['cmayo','Chef mayo','sos'],['imayo','Italiano mayo','sos'],['laksa','Curry laksa sauce','sos'],['herb','Italiano mixed herb',''],['cay','Cayenne pepper','lada'],['oreg','Oregano',''],['parsley','Parsley',''],['gbut','Garlic butter',''],['mustard','Signature honey mustard','sos']],
'Sides':[['gtwist','Crazi Garlic Twist','roti bawang'],['ctwist','Cinnamon Twist','roti'],['soup','Creamy Mushroom Soup','sup cendawan'],['fries','Crispy French Fries','kentang'],['curly','Crunchy Curly Fries','kentang'],['rings','Crunchy Onion Rings','bawang'],['ball','Bursting Cheezy Chicken Meatballs','cheese ball ayam'],['nug','Crispy Chicken Nuggets','ayam'],['pop','Crunchy Popcorn Chicken','ayam'],['kdrum','Kentucky Crispy Chicken Drumettes','ayam'],['tender','Kentucky Juicy Chicken Tenders','ayam'],['rdrum','Roasted drumettes (New York, Florida Honey)','ayam'],['temp','Golden Tempura Shrimp','udang'],['fish','Golden Fish Fingers','ikan'],['lava','Dark Chocolate Lava Cake','kek'],['tsach','Tomato Sachet','sos'],['csach','Chili Sachet','sos cili']],
'Drinks':[['pepsi','Pepsi','air'],['up','7Up','air'],['dew','Mountain Dew','air'],['lip','Lipton Ice Lemon Tea','teh air'],['water','Mineral Water','air']],
'Coffee':[['coffee','Coffee beans','kopi'],['milk','Milk','susu'],['choc','Chocolate (drinks)','coklat'],['matcha','Matcha powder',''],['lemon','Lemon','limau'],['apple','Apple flavour (drinks)','epal'],['mango','Mango flavour (drinks)','mangga'],['grape','Grape Jasmine flavour','anggur teh'],['peach','Peach Oolong flavour','teh'],['straw','Strawberry (drinks)','']]};
const N={},ALT={},TOP=new Set();
for(const g in STOCK)for(const [i,n,a] of STOCK[g]){if(n[0]=='+')TOP.add(i);N[i]=n.replace('+','');ALT[i]=a}
// Menus: need = always inside; ask = may be inside, kitchen must confirm; pick = customer chooses one from the list.
const M=[],add=(cat,name,need,o={})=>M.push({id:'m:'+name,cat,name,need:need?need.split(' '):[],ask:(o.ask||'').split(' ').filter(Boolean),pick:o.pick||[],unk:!need});
const crust={t:'crust',of:['dough','thin']};
const pz=(cat,name,need,ask)=>add(cat,name,'mozz '+need,{ask,pick:[crust]});
const T='Traditional Pizza',S='Signature Pizza',C="Chef's Best Pizza";
pz(T,'Simply Cheese Pizza','duncan herb');pz(T,'Aloha Pizza','duncan roll pine');pz(T,'Aloha Deluxe Pizza','duncan roll onion pine crab');
pz(T,'Bolognese Chicken Pizza','duncan bolo');pz(T,'Chicken Classic Pizza','duncan chicken mush');
pz(T,'Spicy Chicken Delite Pizza','duncan pepper pine mush chicken onion cay');
pz(T,'US Favourite Chicken Pizza','duncan chickpep');pz(T,'US Favourite Beef Pizza','duncan beefpep');
pz(T,'Vegi Lover Pizza','duncan pepper onion pine tomato mush');pz(T,'Spicy Vegi Lover Pizza','tomyam pepper onion pine tomato mush');
pz(S,'Italian Aloha Pizza','itals roll pine','carb');pz(S,'Italian Aloha Deluxe Pizza','itals roll pine onion crab','carb');
pz(S,'Italiano Chicken Pizza','itals carb italchick onion mush herb cmayo');pz(S,'Texas BBQ Chicken Pizza','bbq bbqchick onion pine','duncan');
pz(S,'Tuna Delite Pizza','duncan pepper onion tuna pine mayo');pz(S,'Tom Yum Chicken Delite Pizza','tomyam tychick onion mush tomato pine');
pz(S,'Macho Meat Lover Pizza','duncan beefpep chunky roll');pz(S,'Italian Way Pizza','duncan beefpep mush pepper onion roll oreg');
pz(C,'Indiana BBQ Smokey Duck Pizza','bbq onion pine duck','duncan');pz(C,'San Diego Golden Tempura Pizza','itals onion pepper crab temp herb imayo');
pz(C,"Fish 'N' Chip Pizza",'tartar fish cherry onion');
const regular=M.map(m=>m.id);
const F='Fountain Pizza',Z='Tab not confirmed';
add(Z,'Golden Crown Pizza (Large)','mex mozz shred onion pepper cherry parsley gbut',{ask:'dough'});
add(F,'Cheese Fountain Pizza Aloha (Large)','mozz',{ask:'roll pine dough duncan'});
add(F,'Cheese Fountain Pizza Beef Pepperoni (Large)','mozz beefpep',{ask:'dough duncan'});
add(F,'Cheese Fountain Pizza Chicken Pepperoni (Large)','mozz chickpep',{ask:'dough duncan'});
add(F,'Cheese Fountain Pizza Texas BBQ Chicken (Large)','mozz bbqchick',{ask:'bbq onion pine dough duncan'});
add(F,'Musang King Durian Pistachio Cheese Pizza (Large)','durian pist',{ask:'mozz dough'});
add('Gepuk Special','Ayam Gepuk Pizza','');
const P='Pasta & Lasagna',pa=(n,x)=>add(P,n,x);
pa('Spaghetti Chicken Bolognese','spag bolo');pa('Spaghetti Chicken Bolognese Golden Fish Fingers','spag bolo fish');
pa('Spaghetti Chicken Bolognese Golden Tempura Shrimp','spag bolo temp');pa('Spaghetti Chicken Bolognese Popcorn Chicken','spag bolo pop');
pa('Spaghetti Ocean Carbonara','spag carb shrimp crab');pa('Spaghetti Smokey Duck & Mushroom Carbonara','spag carb duck mush');
pa('Spaghetti Singapore Seafood Curry Laksa','spag laksa temp');
pa('US Lasagna','lasag bolo carb mozz');
const A='Appetizers & Sides',s=(n,x,ask)=>add(A,n,x,{ask});
s('Crazi Garlic Twist (4 pcs)','gtwist','dough gbut');s('Cinnamon Twist Bread (4 pcs)','ctwist','dough');s('Creamy Mushroom Soup','soup','mush');
s('Crispy French Fries','fries');s('Crunchy Curly Fries','curly');s('Crunchy Onion Rings (10 pcs)','rings');
s('Bursting Cheezy Chicken Meatballs (5 pcs)','ball');s('Crispy Chicken Nuggets (6 pcs)','nug');s('Crunchy Popcorn Chicken','pop');
s('Kentucky Crispy Chicken Drumettes (3 pcs)','kdrum');s('Kentucky Juicy Chicken Tenders (3 pcs)','tender','mustard');
for(const k of['New York','Florida Honey'])for(const c of[6,10])s(`${k} Chicken Drumettes (${c} pcs)`,'rdrum');
s('Tokyo Golden Tempura Shrimp (3 pcs)','temp');s('Alaska Golden Fish Fingers (3 pcs)','fish','tartar');
s("Belgian's Dark Chocolate Lava Cake",'lava');s('Tomato Sachet','tsach');s('Chili Sachet','csach');
const DR=['pepsi','up','dew','lip','water'],drink={t:'drink',of:DR},X='X-Meal For 1';
const solo=['Aloha','US Favourite Chicken','US Favourite Beef','Vegi Lover','Italiano Chicken','Texas BBQ Chicken','Tuna Delite'].map(n=>`m:${n} Pizza`);
for(const [n,i] of [['Crazi Garlic Twist (4 pcs)','gtwist'],['Cinnamon Twist (4 pcs)','ctwist'],['Kentucky Crispy Chicken Drumette (2 pcs)','kdrum'],['Crispy Chicken Nugget (5 pcs)','nug'],['Crunchy Onion Rings (8 pcs)','rings'],['Crispy French Fries','fries'],['Crunchy Curly Fries','curly'],['Bursting Cheezy Chicken Meatball (4 pcs)','ball'],['Alaska Golden Fish Finger (3 pcs)','fish'],['Tokyo Golden Tempura Shrimp (3 pcs)','temp'],['Kentucky Juicy Chicken Tender (2 pcs)','tender'],['Crunchy Popcorn Chicken','pop']])
 add(X,'X Solo - '+n,'dough '+i,{pick:[{t:'pizza',of:solo},{t:'add-on',opt:1,of:['soup','lava',...DR]}]});
const reg={t:'pizza',of:regular},L="Lover's Pizza",D='App Exclusive Deals',U='Bundle Combo';
// From the app screens, 31 Dec 2026.
const fav={t:'pizza',of:['Simply Cheese','Aloha','US Favourite Chicken','US Favourite Beef','Aloha Deluxe','Bolognese Chicken','Chicken Classic','Vegi Lover','Italian Aloha','Italian Aloha Deluxe','Italiano Chicken','Texas BBQ Chicken','Tuna Delite',"Fish 'N' Chip"].map(n=>`m:${n} Pizza`)};
const side={t:'side',of:['kdrum','gtwist','ctwist','fries','ball','nug','rings','temp','fish','pop']},sweet={t:'add-on',opt:1,of:['lava']};
const pasta={t:'pasta',of:['Spaghetti Chicken Bolognese','Spaghetti Chicken Bolognese Golden Fish Fingers','Spaghetti Chicken Bolognese Golden Tempura Shrimp','Spaghetti Chicken Bolognese Popcorn Chicken','US Lasagna'].map(n=>'m:'+n)};
const more={t:'add-on',opt:1,of:['soup','gtwist','ctwist','fries','curly','rings','lava','temp','fish','pop','rdrum',...DR]};
add(D,'The Buddy Set','fries soup',{pick:[fav,drink]});add(D,'The Sharing Table','gtwist soup',{pick:[fav,drink,sweet]});
add(D,'The Makan Besar Set','soup',{pick:[fav,pasta,side,drink,sweet]});add(D,'Grand Feast Combo','lava',{pick:[fav,side,drink]});
add(L,"Lover's Pizza (Regular)",'mozz',{pick:[reg,more]});add(L,"Lover's Pizza - Set A - 2 Pax",'gtwist soup pepsi',{pick:[reg,more]});add(L,"Lover's Pizza - Set B - 4 Pax",'gtwist soup pepsi',{pick:[reg,more]});
add(U,'Amazing 4','gtwist nug ball kdrum');add(U,'Fantastic 4','pop rings ball nug');
for(const [c,n] of[[Z,'Friends Getaway Combo'],[Z,'Friends Getaway Party']])add(c,n,'');
const K='US Coffee',k=(n,x,ask)=>add(K,n,x,{ask});
k('Apple Americano Cooler','coffee apple','lemon');k('Mango Americano Cooler','coffee mango','lemon');k('Iced Americano','coffee');k('Iced Latte','coffee milk');
k('Iced Mocha','coffee choc','milk');k('Iced Chocolate','choc','milk');k('Zen Matcha Cooler','matcha','lemon');k('Matcha Latte','matcha milk');k('Strawberry Matcha Latte','matcha milk straw');
k('Grape Jasmine Tea Cooler','grape','lemon');k('Apple Cooler','apple','lemon');k('Sunset Mango Cooler','mango','lemon');k('Peach Oolong Tea Cooler','peach','lemon');k('Lemonade Cooler','lemon');
for(const [n,i] of [['Pepsi (Regular)','pepsi'],['7Up (Regular)','up'],['Mountain Dew (Regular)','dew'],['Lipton Ice Lemon Tea (Regular)','lip'],['Mineral Water (500ml)','water']])add('Beverage',n,i);
// Tab order, same as the menu app.
const TABS=['Gepuk Special',F,D,X,L,T,S,C,P,A,'Beverage',K,U,Z];
M.sort((a,b)=>TABS.indexOf(a.cat)-TABS.indexOf(b.cat));
let by={};for(const m of M){m.ask=m.ask.map(i=>i.replace('_',' '));N[m.id]=m.name;ALT[m.id]=''}
window.DATA = { STOCK, MENUS: M, NAMES: N, ALT, TABS };
})();
