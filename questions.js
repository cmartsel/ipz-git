const questions = [
 ['Створіть репозиторій у поточній папці','git init','git clone','git status','init створює службову директорію .git для зберігання історії.'],
 ['Підготуйте тільки index.html до коміту','git add index.html','git add .','git push','add копіює поточну версію вибраного файлу до індексу.'],
 ['Збережіть підготовлені зміни в історії','git commit -m "Сайт"','git status','git fetch','Коміт зберігає знімок підготовлених файлів і повідомлення.'],
 ['Створіть гілку quiz і одразу перейдіть до неї','git switch -c quiz','git branch quiz','git switch master','Параметр -c створює гілку. Команда git branch quiz лише створила б її.'],
 ['Перебуваючи в master, приєднайте зміни з quiz','git merge quiz','git switch quiz','git diff quiz','merge об’єднує історію вибраної гілки з поточною.'],
 ['Надішліть master до репозиторію origin','git push origin master','git fetch origin','git pull origin master','push надсилає коміти й оновлює гілку на сервері.']
]
