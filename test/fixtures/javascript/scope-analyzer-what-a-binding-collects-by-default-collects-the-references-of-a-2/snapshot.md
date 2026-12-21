## tokenizes: tokens

```
class[6,11] name[12,13] {[14,15] name[16,17] ([17,18] )[18,19] {[20,21] return[22,28] name[29,30] ;[30,31] }[32,33] }[34,35] name[41,42] ;[42,43] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ClassDeclaration[6,35]
    id: Identifier[12,13] name="C"
    body: ClassBody[14,35]
      body: MethodDefinition[16,33] kind="method"
        key: Identifier[16,17] name="m"
        value: FunctionExpression[17,33]
          body: BlockStatement[20,33]
            body: ReturnStatement[22,31]
              argument: Identifier[29,30] name="C"
  body[1]: ExpressionStatement[41,43]
    expression: Identifier[41,42] name="C"
```

## prints {"mode":"beautify"}: code

```
class C {
  m() {
    return C;
  }
}
C;
```

## prints {"mode":"minify"}: code

```
class C{m(){return C}}C;
```

## prints {"mode":"copy"}: code

```

					class C { m() { return C; } }
					C;
				
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [12,13] <- 41#1
    #2 class ClassDeclaration@6
      C [12,13] <- 29#3
      #3 function FunctionExpression@17
        arguments
```
