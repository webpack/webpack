## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[5,8] comment[9,22|11,20|9,11]/* )[22,23] ([23,24] )[24,25] name[26,27] =[28,29] new[30,33] ([34,35] name[35,36] comment[37,50|39,48|37,39]/* )[50,51] ([51,52] )[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="a"
      right: CallExpression[4,25]
        callee: Identifier[5,8] name="foo"
  body[1]: ExpressionStatement[26,53]
    expression: AssignmentExpression[26,53] operator="="
      left: Identifier[26,27] name="a"
      right: NewExpression[30,53]
        callee: Identifier[35,36] name="A"
```

## prints {"mode":"beautify"}: code

```
a = foo();
a = new A();
```

## prints {"mode":"minify"}: code

```
a=foo();a=new A;
```

## prints {"mode":"copy"}: code

```
a = (foo /* comment */)()
a = new (A /* comment */)()

```
