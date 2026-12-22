## tokenizes: tokens

```
class[5,10] name[11,12] {[13,14] }[14,15] name[20,23] name[24,25] =[26,27] new[28,31] name[32,33] ([33,34] )[34,35] ;[35,36] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ClassDeclaration[5,15]
    id: Identifier[11,12] name="A"
    body: ClassBody[13,15]
  body[1]: VariableDeclaration[20,36] kind="let"
    declarations: VariableDeclarator[24,35]
      id: Identifier[24,25] name="b"
      init: NewExpression[28,35]
        callee: Identifier[32,33] name="A"
```

## prints {"mode":"beautify"}: code

```
class A {}
let b = new A();
```

## prints {"mode":"minify"}: code

```
class A{}let b=new A;
```

## prints {"mode":"copy"}: code

```

				class A {}
				let b = new A();
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    A [11,12] <- 32#1
    b [24,25] <- 24#1
    #2 class ClassDeclaration@5
      A [11,12]
```
