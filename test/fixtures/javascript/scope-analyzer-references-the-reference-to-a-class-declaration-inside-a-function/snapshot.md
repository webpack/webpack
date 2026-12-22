## tokenizes: tokens

```
class[5,10] name[11,12] {[13,14] }[14,15] function[20,28] name[29,32] ([32,33] )[33,34] {[35,36] name[42,45] name[46,47] =[48,49] new[50,53] name[54,55] ([55,56] )[56,57] ;[57,58] }[63,64] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: ClassDeclaration[5,15]
    id: Identifier[11,12] name="A"
    body: ClassBody[13,15]
  body[1]: FunctionDeclaration[20,64]
    id: Identifier[29,32] name="foo"
    body: BlockStatement[35,64]
      body: VariableDeclaration[42,58] kind="let"
        declarations: VariableDeclarator[46,57]
          id: Identifier[46,47] name="b"
          init: NewExpression[50,57]
            callee: Identifier[54,55] name="A"
```

## prints {"mode":"beautify"}: code

```
class A {}
function foo() {
  let b = new A();
}
```

## prints {"mode":"minify"}: code

```
class A{}function foo(){let b=new A}
```

## prints {"mode":"copy"}: code

```

				class A {}
				function foo() {
					let b = new A();
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    A [11,12] <- 54#3
    foo [29,32]
    #2 class ClassDeclaration@5
      A [11,12]
    #3 function FunctionDeclaration@20
      arguments
      b [46,47] <- 46#3
```
