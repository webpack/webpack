## tokenizes: tokens

```
name[0,1] =[2,3] class[4,9] {[10,11] }[11,12] ;[12,13] name[14,15] =[16,17] class[18,23] name[24,25] extends[26,33] ([34,35] name[35,36] )[36,37] {[38,39] }[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: ClassExpression[4,12]
        body: ClassBody[10,12]
  body[1]: ExpressionStatement[14,41]
    expression: AssignmentExpression[14,40] operator="="
      left: Identifier[14,15] name="x"
      right: ClassExpression[18,40]
        id: Identifier[24,25] name="A"
        superClass: Identifier[35,36] name="B"
        body: ClassBody[38,40]
```

## prints {"mode":"beautify"}: code

```
x = class {};
x = class A extends B {};
```

## prints {"mode":"minify"}: code

```
x=class{};x=class A extends B{};
```

## prints {"mode":"copy"}: code

```
x = class {}; x = class A extends (B) {};
```
