## tokenizes: tokens

```
comment[1,9|3,9|1,3]// comment[10,19|12,19|10,12]// const[20,25] name[26,27] =[28,29] num[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: VariableDeclaration[20,31] kind="const"
    declarations: VariableDeclarator[26,31]
      id: Identifier[26,27] name="y"
      init: Literal[30,31] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
const y = 5;
```

## prints {"mode":"minify"}: code

```
const y=5;
```

## prints {"mode":"copy"}: code

```

// howdy
// hi lol
const y = 5

```
