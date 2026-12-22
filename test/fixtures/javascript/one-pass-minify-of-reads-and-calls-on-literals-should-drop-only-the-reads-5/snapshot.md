## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] null[12,16] ;[16,17] name[18,23] .[23,24] name[24,25] ;[25,26] var[27,30] name[31,36] =[37,38] void[39,43] num[44,45] ;[45,46] name[47,52] .[52,53] name[53,54] ;[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,9] name="value"
      init: Literal[12,16] raw="null"
  body[1]: ExpressionStatement[18,26]
    expression: MemberExpression[18,25]
      object: Identifier[18,23] name="value"
      property: Identifier[24,25] name="x"
  body[2]: VariableDeclaration[27,46] kind="var"
    declarations: VariableDeclarator[31,45]
      id: Identifier[31,36] name="other"
      init: UnaryExpression[39,45] prefix operator="void"
        argument: Literal[44,45] value=0 raw="0"
  body[3]: ExpressionStatement[47,55]
    expression: MemberExpression[47,54]
      object: Identifier[47,52] name="other"
      property: Identifier[53,54] name="y"
```

## prints {"mode":"beautify"}: code

```
var value = null;
value.x;
var other = void 0;
other.y;
```

## prints {"mode":"minify"}: code

```
var value=null;value.x;var other=void 0;other.y;
```

## prints {"mode":"copy"}: code

```
var value = null; value.x; var other = void 0; other.y;

```

## prints {"mode":"minify","compress":{"pure_getters":true,"toplevel":true},"mangle":false}: code

```
null.x,(void 0).y;
```
