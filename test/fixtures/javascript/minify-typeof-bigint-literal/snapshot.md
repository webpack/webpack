## tokenizes: tokens

```
name[0,1] =[2,3] typeof[4,10] num[11,12] ;[12,13] name[22,23] =[24,25] typeof[26,32] string[33,39|34,38]="test" ;[39,40] name[49,50] =[51,52] typeof[53,59] [[60,61] ][61,62] ;[62,63] name[72,73] =[74,75] typeof[76,82] {[83,84] }[84,85] ;[85,86] name[95,96] =[97,98] typeof[99,105] regexp[106,109|107,108]=/./ ;[109,110] name[119,120] =[121,122] typeof[123,129] false[130,135] ;[135,136] name[145,146] =[147,148] typeof[149,155] function[156,164] ([164,165] )[165,166] {[166,167] }[167,168] ;[168,169] name[178,179] =[180,181] typeof[182,188] name[189,198] ;[198,199] name[208,209] =[210,211] typeof[212,218] num[219,221]=1n ;[221,222] end=223
```

## parses: tree

```
Program[0,223] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="a"
      right: UnaryExpression[4,12] prefix operator="typeof"
        argument: Literal[11,12] value=1 raw="1"
  body[1]: ExpressionStatement[22,40]
    expression: AssignmentExpression[22,39] operator="="
      left: Identifier[22,23] name="b"
      right: UnaryExpression[26,39] prefix operator="typeof"
        argument: Literal[33,39] value="test" raw="'test'"
  body[2]: ExpressionStatement[49,63]
    expression: AssignmentExpression[49,62] operator="="
      left: Identifier[49,50] name="c"
      right: UnaryExpression[53,62] prefix operator="typeof"
        argument: ArrayExpression[60,62]
  body[3]: ExpressionStatement[72,86]
    expression: AssignmentExpression[72,85] operator="="
      left: Identifier[72,73] name="d"
      right: UnaryExpression[76,85] prefix operator="typeof"
        argument: ObjectExpression[83,85]
  body[4]: ExpressionStatement[95,110]
    expression: AssignmentExpression[95,109] operator="="
      left: Identifier[95,96] name="e"
      right: UnaryExpression[99,109] prefix operator="typeof"
        argument: Literal[106,109] raw="/./"
  body[5]: ExpressionStatement[119,136]
    expression: AssignmentExpression[119,135] operator="="
      left: Identifier[119,120] name="f"
      right: UnaryExpression[123,135] prefix operator="typeof"
        argument: Literal[130,135] value=false raw="false"
  body[6]: ExpressionStatement[145,169]
    expression: AssignmentExpression[145,168] operator="="
      left: Identifier[145,146] name="g"
      right: UnaryExpression[149,168] prefix operator="typeof"
        argument: FunctionExpression[156,168]
          body: BlockStatement[166,168]
  body[7]: ExpressionStatement[178,199]
    expression: AssignmentExpression[178,198] operator="="
      left: Identifier[178,179] name="h"
      right: UnaryExpression[182,198] prefix operator="typeof"
        argument: Identifier[189,198] name="undefined"
  body[8]: ExpressionStatement[208,222]
    expression: AssignmentExpression[208,221] operator="="
      left: Identifier[208,209] name="i"
      right: UnaryExpression[212,221] prefix operator="typeof"
        argument: Literal[219,221] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
a = typeof 1;
b = typeof "test";
c = typeof [];
d = typeof {};
e = typeof /./;
f = typeof false;
g = typeof function () {};
h = typeof undefined;
i = typeof 1n;
```

## prints {"mode":"minify"}: code

```
a=typeof 1;b=typeof"test";c=typeof[];d=typeof{};e=typeof/./;f=typeof false;g=typeof function(){};h=typeof undefined;i=typeof 1n;
```

## prints {"compress":{"defaults":false,"evaluate":true,"typeofs":true},"mangle":false,"mode":"minify"}: code

```
a="number";b="string";c="object";d="object";e="object";f=typeof!1;g="function";h="undefined";i="bigint";
```

## prints {"mode":"copy"}: code

```
a = typeof 1;
        b = typeof 'test';
        c = typeof [];
        d = typeof {};
        e = typeof /./;
        f = typeof false;
        g = typeof function(){};
        h = typeof undefined;
        i = typeof 1n;

```
