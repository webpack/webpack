## tokenizes: tokens

```
this[0,4] .[4,5] name[5,11] =[12,13] num[14,15] /[16,17] num[18,19] ;[19,20] name[21,28] .[28,29] name[29,32] ([32,33] name[33,36] ,[36,37] [[38,39] num[39,40] /[41,42] num[43,44] ][44,45] )[45,46] ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,19] operator="="
      left: MemberExpression[0,11]
        object: ThisExpression[0,4]
        property: Identifier[5,11] name="result"
      right: BinaryExpression[14,19] operator="/"
        left: Literal[14,15] value=0 raw="0"
        right: Literal[18,19] value=0 raw="0"
  body[1]: ExpressionStatement[21,47]
    expression: CallExpression[21,46]
      callee: MemberExpression[21,32]
        object: Identifier[21,28] name="console"
        property: Identifier[29,32] name="log"
      arguments[0]: Identifier[33,36] name="NaN"
      arguments[1]: ArrayExpression[38,45]
        elements: BinaryExpression[39,44] operator="/"
          left: Literal[39,40] value=0 raw="0"
          right: Literal[43,44] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
this.result = 0 / 0;
console.log(NaN, [0 / 0]);
```

## prints {"mode":"minify"}: code

```
this.result=0/0;console.log(NaN,[0/0]);
```

## prints {"mode":"minify","sourceType":"event-handler","compress":{},"mangle":false}: code

```
this.result=0/0,console.log(NaN,[0/0])
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
this.result=NaN,console.log(NaN,[NaN]);
```

## prints {"mode":"copy"}: code

```
this.result = 0 / 0;
console.log(NaN, [0 / 0]);

```
