## tokenizes: tokens

```
const[6,11] name[12,13] =[14,15] num[16,17] ;[17,18] function[24,32] name[33,36] ([36,37] )[37,38] {[39,40] const[47,52] name[53,54] =[55,56] name[57,58] ;[58,59] }[65,66] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: VariableDeclaration[6,18] kind="const"
    declarations: VariableDeclarator[12,17]
      id: Identifier[12,13] name="a"
      init: Literal[16,17] value=0 raw="0"
  body[1]: FunctionDeclaration[24,66]
    id: Identifier[33,36] name="foo"
    body: BlockStatement[39,66]
      body: VariableDeclaration[47,59] kind="const"
        declarations: VariableDeclarator[53,58]
          id: Identifier[53,54] name="b"
          init: Identifier[57,58] name="a"
```

## prints {"mode":"beautify"}: code

```
const a = 0;
function foo() {
  const b = a;
}
```

## prints {"mode":"minify"}: code

```
const a=0;function foo(){const b=a}
```

## prints {"mode":"copy"}: code

```

					const a = 0;
					function foo() {
						const b = a;
					}
				
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [12,13] <- 12#1 57#2
    foo [33,36]
    #2 function FunctionDeclaration@24
      arguments
      b [53,54] <- 53#2
```
