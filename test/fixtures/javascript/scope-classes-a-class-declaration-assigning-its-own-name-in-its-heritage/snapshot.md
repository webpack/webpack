## tokenizes: tokens

```
name[0,3] name[4,7] ;[7,8] class[9,14] name[15,16] extends[17,24] ([25,26] name[26,29] =[30,31] name[32,33] ,[33,34] class[35,40] {[41,42] }[42,43] )[43,44] {[45,46] }[46,47] new[48,51] name[52,53] ([53,54] )[54,55] ;[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
  body[1]: ClassDeclaration[9,47]
    id: Identifier[15,16] name="C"
    superClass: SequenceExpression[26,43]
      expressions[0]: AssignmentExpression[26,33] operator="="
        left: Identifier[26,29] name="foo"
        right: Identifier[32,33] name="C"
      expressions[1]: ClassExpression[35,43]
        body: ClassBody[41,43]
    body: ClassBody[45,47]
  body[2]: ExpressionStatement[48,56]
    expression: NewExpression[48,55]
      callee: Identifier[52,53] name="C"
```

## prints {"mode":"beautify"}: code

```
let foo;
class C extends(foo = C, class {}){}
new C();
```

## prints {"mode":"minify"}: code

```
let foo;class C extends(foo=C,class{}){}new C;
```

## prints {"mode":"copy"}: code

```
let foo; class C extends (foo = C, class {}) {} new C();
```
