## tokenizes: tokens

```
name[5,8] name[9,12] ;[12,13] class[18,23] name[24,25] extends[26,33] ([34,35] name[35,38] =[39,40] name[41,42] ,[42,43] class[44,49] {[50,51] }[51,52] )[52,53] {[54,55] }[55,56] new[61,64] name[65,66] ([66,67] )[67,68] ;[68,69] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: VariableDeclaration[5,13] kind="let"
    declarations: VariableDeclarator[9,12]
      id: Identifier[9,12] name="foo"
  body[1]: ClassDeclaration[18,56]
    id: Identifier[24,25] name="C"
    superClass: SequenceExpression[35,52]
      expressions[0]: AssignmentExpression[35,42] operator="="
        left: Identifier[35,38] name="foo"
        right: Identifier[41,42] name="C"
      expressions[1]: ClassExpression[44,52]
        body: ClassBody[50,52]
    body: ClassBody[54,56]
  body[2]: ExpressionStatement[61,69]
    expression: NewExpression[61,68]
      callee: Identifier[65,66] name="C"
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

				let foo;
				class C extends (foo = C, class {}) {}
				new C();
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    foo [9,12] <- 35#2
    C [24,25] <- 65#1
    #2 class ClassDeclaration@18
      C [24,25] <- 41#2
      #3 class ClassExpression@44
```
