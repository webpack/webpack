## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] ([11,12] string[12,15|13,14]="a" ,[15,16] string[17,20|18,19]="a" )[20,21] ;[21,22] name[23,29] .[29,30] name[30,34] ([34,35] string[35,38|36,37]="b" ,[38,39] string[40,43|41,42]="b" )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: CallExpression[0,21]
      callee: MemberExpression[0,11]
        object: Identifier[0,6] name="assert"
        property: Identifier[7,11] name="same"
      arguments[0]: Literal[12,15] value="a" raw="\"a\""
      arguments[1]: Literal[17,20] value="a" raw="\"a\""
  body[1]: ExpressionStatement[23,45]
    expression: CallExpression[23,44]
      callee: MemberExpression[23,34]
        object: Identifier[23,29] name="assert"
        property: Identifier[30,34] name="same"
      arguments[0]: Literal[35,38] value="b" raw="\"b\""
      arguments[1]: Literal[40,43] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
assert.same("a", "a");
assert.same("b", "b");
```

## prints {"mode":"minify"}: code

```
assert.same("a","a");assert.same("b","b");
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
assert.same(`a`,`a`);assert.same(`b`,`b`);
```

## prints {"mode":"copy"}: code

```
assert.same("a", "a");
assert.same("b", "b");

```
