## tokenizes: tokens

```
name[0,1] =[2,3] class[4,9] {[10,11] }[11,12] /[13,14] num[15,16] ;[16,17] class[18,23] name[24,25] {[26,27] }[27,28] regexp[29,33|30,32]=/re/ end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,16] operator="/"
        left: ClassExpression[4,12]
          body: ClassBody[10,12]
        right: Literal[15,16] value=2 raw="2"
  body[1]: ClassDeclaration[18,28]
    id: Identifier[24,25] name="A"
    body: ClassBody[26,28]
  body[2]: ExpressionStatement[29,33]
    expression: Literal[29,33] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
x = class {} / 2;
class A {}
/re/;
```

## prints {"mode":"minify"}: code

```
x=class{}/2;class A{}/re/;
```

## prints {"mode":"copy"}: code

```
x = class {} / 2; class A {} /re/
```
