## tokenizes: tokens

```
function[4,12] name[13,14] ([14,15] )[15,16] {[17,18] function[23,31] name[32,33] ([33,34] )[34,35] {[36,37] name[43,46] name[47,48] =[49,50] num[51,52] ;[52,53] return[59,65] name[66,67] +/-[68,69] name[70,71] ;[71,72] }[77,78] return[83,89] name[90,91] ;[91,92] }[96,97] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: FunctionDeclaration[4,97]
    id: Identifier[13,14] name="f"
    body: BlockStatement[17,97]
      body[0]: FunctionDeclaration[23,78]
        id: Identifier[32,33] name="g"
        body: BlockStatement[36,78]
          body[0]: VariableDeclaration[43,53] kind="let"
            declarations: VariableDeclarator[47,52]
              id: Identifier[47,48] name="b"
              init: Literal[51,52] value=0 raw="0"
          body[1]: ReturnStatement[59,72]
            argument: BinaryExpression[66,71] operator="+"
              left: Identifier[66,67] name="b"
              right: Identifier[70,71] name="b"
      body[1]: ReturnStatement[83,92]
        argument: Identifier[90,91] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g() {
    let b = 0;
    return b + b;
  }
  return g;
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(){let b=0;return b+b}return g}
```

## prints {"mode":"copy"}: code

```

			function f() {
				function g() {
					let b = 0;
					return b + b;
				}
				return g;
			}
		
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    f [13,14]
    #2 function FunctionDeclaration@4
      arguments
      g [32,33] <- 90#2
      #3 function FunctionDeclaration@23
        arguments
        b [47,48] <- 47#3 66#3 70#3
```
