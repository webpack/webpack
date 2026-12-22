## tokenizes: tokens

```
name[5,8] name[9,12] ;[12,13] ([18,19] class[19,24] name[25,26] extends[27,34] ([35,36] name[36,39] =[40,41] name[42,43] ,[43,44] class[45,50] {[51,52] }[52,53] )[53,54] {[55,56] }[56,57] )[57,58] ;[58,59] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: VariableDeclaration[5,13] kind="let"
    declarations: VariableDeclarator[9,12]
      id: Identifier[9,12] name="foo"
  body[1]: ExpressionStatement[18,59]
    expression: ClassExpression[19,57]
      id: Identifier[25,26] name="C"
      superClass: SequenceExpression[36,53]
        expressions[0]: AssignmentExpression[36,43] operator="="
          left: Identifier[36,39] name="foo"
          right: Identifier[42,43] name="C"
        expressions[1]: ClassExpression[45,53]
          body: ClassBody[51,53]
      body: ClassBody[55,57]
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

				let foo;
				(class C extends (foo = C, class {}) {});
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    foo [9,12] <- 36#2
    #2 class ClassExpression@19
      C [25,26] <- 42#2
      #3 class ClassExpression@45
```
