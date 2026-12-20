## tokenizes: tokens

```
if[0,2] ([3,4] name[4,7] )[7,8] name[9,10] =[11,12] name[13,14] ;[14,15] comment[16,25|18,23|16,18]/* else[26,30] name[31,34] .[34,35] name[35,40] ;[40,41] if[43,45] ([46,47] name[47,50] )[50,51] name[52,53] =[54,55] name[56,57] ;[57,58] else[59,63] comment[64,73|66,71|64,66]/* name[74,77] .[77,78] name[78,83] ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: IfStatement[0,41]
    test: Identifier[4,7] name="foo"
    consequent: ExpressionStatement[9,15]
      expression: AssignmentExpression[9,14] operator="="
        left: Identifier[9,10] name="a"
        right: Identifier[13,14] name="b"
    alternate: ExpressionStatement[31,41]
      expression: MemberExpression[31,40]
        object: Identifier[31,34] name="foo"
        property: Identifier[35,40] name="split"
  body[1]: IfStatement[43,84]
    test: Identifier[47,50] name="foo"
    consequent: ExpressionStatement[52,58]
      expression: AssignmentExpression[52,57] operator="="
        left: Identifier[52,53] name="a"
        right: Identifier[56,57] name="b"
    alternate: ExpressionStatement[74,84]
      expression: MemberExpression[74,83]
        object: Identifier[74,77] name="foo"
        property: Identifier[78,83] name="split"
```

## prints {"mode":"beautify"}: code

```
if (foo) a = b; else foo.split;

if (foo) a = b; else foo.split;
```

## prints {"mode":"minify"}: code

```
if(foo)a=b;else foo.split;if(foo)a=b;else foo.split;
```

## prints {"mode":"copy"}: code

```
if (foo) a = b;
/* foo */ else foo.split;

if (foo) a = b;
else /* foo */ foo.split;

```
