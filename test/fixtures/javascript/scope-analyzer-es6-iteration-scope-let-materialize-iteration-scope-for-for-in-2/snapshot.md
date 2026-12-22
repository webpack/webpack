## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] name[25,28] name[29,30] =[31,32] num[33,35] ;[35,36] for[42,45] ([46,47] name[47,50] {[51,52] name[53,54] ,[54,55] name[56,57] ,[57,58] name[59,60] }[61,62] in[63,65] name[66,67] )[67,68] {[69,70] name[77,84] .[84,85] name[85,88] ([88,89] name[89,90] )[90,91] ;[91,92] }[98,99] }[104,105] ([105,106] )[106,107] )[107,108] ;[108,109] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body: ExpressionStatement[5,109]
    expression: CallExpression[6,107]
      callee: FunctionExpression[6,105]
        body: BlockStatement[18,105]
          body[0]: VariableDeclaration[25,36] kind="let"
            declarations: VariableDeclarator[29,35]
              id: Identifier[29,30] name="i"
              init: Literal[33,35] value=20 raw="20"
          body[1]: ForInStatement[42,99]
            left: VariableDeclaration[47,62] kind="let"
              declarations: VariableDeclarator[51,62]
                id: ObjectPattern[51,62]
                  properties[0]: Property[53,54] shorthand kind="init"
                    key: Identifier[53,54] name="i"
                    value: Identifier[53,54] name="i"
                  properties[1]: Property[56,57] shorthand kind="init"
                    key: Identifier[56,57] name="j"
                    value: Identifier[56,57] name="j"
                  properties[2]: Property[59,60] shorthand kind="init"
                    key: Identifier[59,60] name="k"
                    value: Identifier[59,60] name="k"
            right: Identifier[66,67] name="i"
            body: BlockStatement[69,99]
              body: ExpressionStatement[77,92]
                expression: CallExpression[77,91]
                  callee: MemberExpression[77,88]
                    object: Identifier[77,84] name="console"
                    property: Identifier[85,88] name="log"
                  arguments: Identifier[89,90] name="i"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    let i = 20;
    for (let { i, j, k } in i) {
      console.log(i);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){let i=20;for(let{i,j,k}in i){console.log(i)}})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					let i = 20;
					for (let { i, j, k } in i) {
						console.log(i);
					}
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      i [29,30] <- 29#2
      #3 for ForInStatement@42
        i [53,54] <- 53#3 66#3 89#3
        j [56,57] <- 56#3
        k [59,60] <- 59#3
free: console 77#3
shorthands: 53 56 59
```
