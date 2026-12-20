## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] regexp[9,13|10,11|12,13]=/a/g ;[13,14] num[15,17]=1n ;[17,18] num[19,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,6] name="re"
      init: Literal[9,13] raw="/a/g"
  body[1]: ExpressionStatement[15,18]
    expression: Literal[15,17] value=1n raw="1n"
  body[2]: ExpressionStatement[19,23]
    expression: Literal[19,22] value=0.1 raw="0.1"
```

## prints {"mode":"beautify"}: code

```
var re = /a/g;
1n;
.1;
```

## prints {"mode":"minify"}: code

```
var re=/a/g;1n;.1;
```

## prints {"mode":"copy"}: code

```
var re = /a/g; 1n; 0.1;
```
