## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[12,13] +/-[18,19] num[24,25] ;[26,27] comment[28,46|30,46|28,30]// name[47,50] name[51,52] =[53,54] num[59,60] +/-[65,66] num[71,72] ;[73,74] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="let"
    declarations: VariableDeclarator[4,25]
      id: Identifier[4,5] name="x"
      init: BinaryExpression[12,25] operator="+"
        left: Literal[12,13] value=1 raw="1"
        right: Literal[24,25] value=1 raw="1"
  body[1]: VariableDeclaration[47,74] kind="let"
    declarations: VariableDeclarator[51,72]
      id: Identifier[51,52] name="y"
      init: BinaryExpression[59,72] operator="+"
        left: Literal[59,60] value=1 raw="1"
        right: Literal[71,72] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let x = 1 + 1;
let y = 1 + 1;
```

## prints {"mode":"minify"}: code

```
let x=1+1;let y=1+1;
```

## prints {"mode":"copy"}: code

```
let x =
    1
    +
    1
;
// prettier-ignore
let y =
    1
    +
    1
;

```
