## tokenizes: tokens

```
name[0,1] =[2,3] this[4,8] ;[8,9] name[10,11] =[12,13] null[14,18] ;[18,19] name[20,21] =[22,23] true[24,28] ;[28,29] name[30,31] =[32,33] false[34,39] ;[39,40] name[41,42] =[43,44] name[45,54] ;[54,55] name[56,57] =[58,59] name[60,63] ;[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: ThisExpression[4,8]
  body[1]: ExpressionStatement[10,19]
    expression: AssignmentExpression[10,18] operator="="
      left: Identifier[10,11] name="x"
      right: Literal[14,18] raw="null"
  body[2]: ExpressionStatement[20,29]
    expression: AssignmentExpression[20,28] operator="="
      left: Identifier[20,21] name="x"
      right: Literal[24,28] value=true raw="true"
  body[3]: ExpressionStatement[30,40]
    expression: AssignmentExpression[30,39] operator="="
      left: Identifier[30,31] name="x"
      right: Literal[34,39] value=false raw="false"
  body[4]: ExpressionStatement[41,55]
    expression: AssignmentExpression[41,54] operator="="
      left: Identifier[41,42] name="x"
      right: Identifier[45,54] name="undefined"
  body[5]: ExpressionStatement[56,64]
    expression: AssignmentExpression[56,63] operator="="
      left: Identifier[56,57] name="x"
      right: Identifier[60,63] name="NaN"
```

## prints {"mode":"beautify"}: code

```
x = this;
x = null;
x = true;
x = false;
x = undefined;
x = NaN;
```

## prints {"mode":"minify"}: code

```
x=this;x=null;x=true;x=false;x=undefined;x=NaN;
```

## prints {"mode":"copy"}: code

```
x = this; x = null; x = true; x = false; x = undefined; x = NaN;
```
