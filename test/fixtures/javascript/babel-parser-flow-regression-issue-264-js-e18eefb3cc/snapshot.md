## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] [[16,17] name[17,20] </>/<=/>=[21,23] num[24,26] ][26,27] :[28,29] string[30,41|31,40]="Too young" }[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: VariableDeclaration[0,44] kind="const"
    declarations: VariableDeclarator[6,43]
      id: Identifier[6,9] name="map"
      init: ObjectExpression[12,43]
        properties: Property[16,41] computed kind="init"
          key: BinaryExpression[17,26] operator="<="
            left: Identifier[17,20] name="age"
            right: Literal[24,26] value=17 raw="17"
          value: Literal[30,41] value="Too young" raw="'Too young'"
```

## prints {"mode":"beautify"}: code

```
const map = {
  [age <= 17]: "Too young",
};
```

## prints {"mode":"minify"}: code

```
const map={[age<=17]:"Too young"};
```

## prints {"mode":"copy"}: code

```
const map = {
  [age <= 17] : 'Too young'
};

```
