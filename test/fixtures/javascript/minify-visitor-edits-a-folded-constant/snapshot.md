## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,14] ;[14,15] name[16,19] ([19,20] name[20,24] ,[24,25] name[26,30] +/-[31,32] num[33,34] )[34,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,10] name="base"
      init: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[16,36]
    expression: CallExpression[16,35]
      callee: Identifier[16,19] name="use"
      arguments[0]: Identifier[20,24] name="base"
      arguments[1]: BinaryExpression[26,34] operator="+"
        left: Identifier[26,30] name="base"
        right: Literal[33,34] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const base = 1;
use(base, base + 1);
```

## prints {"mode":"minify"}: code

```
const base=1;use(base,base+1);
```

## prints {"mode":"minify","compress":{},"mangle":false,"visit":{"types":["Literal"],"exit":true,"at":[{"type":"Literal","nth":0,"do":"setValue","args":[5]}]}}: code

```
const base=5;use(5,6);
```

## prints {"mode":"minify","compress":{},"mangle":false,"visit":{"types":["Literal"],"exit":true,"at":[{"type":"Literal","nth":0,"do":"setValue","args":[5]}]}}: visits

```
Literal[13,14] !setValue
/Literal
Literal[33,34]
/Literal
```

## prints {"mode":"minify","compress":{},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"use","do":"setName","args":["take"]}]}}: code

```
const base=1;take(1,2);
```

## prints {"mode":"minify","compress":{},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"use","do":"setName","args":["take"]}]}}: visits

```
Identifier[6,10]
Identifier[16,19] !setName
Identifier[20,24]
Identifier[26,30]
```

## prints {"mode":"copy"}: code

```
const base = 1;
use(base, base + 1);

```
