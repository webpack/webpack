## tokenizes: tokens

```
name[0,3] name[4,7] ;[7,8] ([9,10] class[10,15] name[16,17] extends[18,25] ([26,27] name[27,30] =[31,32] name[33,34] ,[34,35] class[36,41] {[42,43] }[43,44] )[44,45] {[46,47] }[47,48] )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
  body[1]: ExpressionStatement[9,50]
    expression: ClassExpression[10,48]
      id: Identifier[16,17] name="C"
      superClass: SequenceExpression[27,44]
        expressions[0]: AssignmentExpression[27,34] operator="="
          left: Identifier[27,30] name="foo"
          right: Identifier[33,34] name="C"
        expressions[1]: ClassExpression[36,44]
          body: ClassBody[42,44]
      body: ClassBody[46,48]
```

## prints {"mode":"beautify"}: code

```
let foo;
(class C extends(foo = C, class {}){});
```

## prints {"mode":"minify"}: code

```
let foo;(class C extends(foo=C,class{}){});
```

## prints {"mode":"copy"}: code

```
let foo; (class C extends (foo = C, class {}) {});
```
