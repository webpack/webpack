## tokenizes: tokens

```
name[0,1] comment[2,4|4,4|2,4]// .[7,8] name[8,11] ([11,12] )[12,13] name[15,18] comment[19,21|21,21|19,21]// .[24,25] name[25,28] ([28,29] )[29,30] this[32,36] comment[37,39|39,39|37,39]// .[42,43] name[43,46] ([46,47] )[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: CallExpression[0,13]
      callee: MemberExpression[0,11]
        object: Identifier[0,1] name="a"
        property: Identifier[8,11] name="bla"
  body[1]: ExpressionStatement[15,30]
    expression: CallExpression[15,30]
      callee: MemberExpression[15,28]
        object: Identifier[15,18] name="abc"
        property: Identifier[25,28] name="bla"
  body[2]: ExpressionStatement[32,48]
    expression: CallExpression[32,48]
      callee: MemberExpression[32,46]
        object: ThisExpression[32,36]
        property: Identifier[43,46] name="bla"
```

## prints {"mode":"beautify"}: code

```
a.bla();

abc.bla();

this.bla();
```

## prints {"mode":"minify"}: code

```
a.bla();abc.bla();this.bla();
```

## prints {"mode":"copy"}: code

```
a //
  .bla()

abc //
  .bla()

this //
  .bla()

```
