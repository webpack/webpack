## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] num[9,10] ;[10,11] name[11,18] .[18,19] name[19,22] ([22,23] num[23,24] +/-[24,25] name[25,27] /[27,28] num[28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="const"
    declarations: VariableDeclarator[6,10]
      id: Identifier[6,8] name="of"
      init: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[11,30]
    expression: CallExpression[11,30]
      callee: MemberExpression[11,22]
        object: Identifier[11,18] name="console"
        property: Identifier[19,22] name="log"
      arguments: BinaryExpression[23,29] operator="+"
        left: Literal[23,24] value=1 raw="1"
        right: BinaryExpression[25,29] operator="/"
          left: Identifier[25,27] name="of"
          right: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const of = 1;
console.log(1 + of / 1);
```

## prints {"mode":"minify"}: code

```
const of=1;console.log(1+of/1);
```

## prints {"mode":"copy"}: code

```
const of=1;console.log(1+of/1)
```
