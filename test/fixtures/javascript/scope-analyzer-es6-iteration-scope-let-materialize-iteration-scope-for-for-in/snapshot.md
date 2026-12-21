## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] name[25,28] name[29,30] =[31,32] num[33,35] ;[35,36] for[42,45] ([46,47] name[47,50] name[51,52] in[53,55] name[56,57] )[57,58] {[59,60] name[67,74] .[74,75] name[75,78] ([78,79] name[79,80] )[80,81] ;[81,82] }[88,89] }[94,95] ([95,96] )[96,97] )[97,98] ;[98,99] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body: ExpressionStatement[5,99]
    expression: CallExpression[6,97]
      callee: FunctionExpression[6,95]
        body: BlockStatement[18,95]
          body[0]: VariableDeclaration[25,36] kind="let"
            declarations: VariableDeclarator[29,35]
              id: Identifier[29,30] name="i"
              init: Literal[33,35] value=20 raw="20"
          body[1]: ForInStatement[42,89]
            left: VariableDeclaration[47,52] kind="let"
              declarations: VariableDeclarator[51,52]
                id: Identifier[51,52] name="i"
            right: Identifier[56,57] name="i"
            body: BlockStatement[59,89]
              body: ExpressionStatement[67,82]
                expression: CallExpression[67,81]
                  callee: MemberExpression[67,78]
                    object: Identifier[67,74] name="console"
                    property: Identifier[75,78] name="log"
                  arguments: Identifier[79,80] name="i"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    let i = 20;
    for (let i in i) {
      console.log(i);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){let i=20;for(let i in i){console.log(i)}})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					let i = 20;
					for (let i in i) {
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
        i [51,52] <- 51#3 56#3 79#3
free: console 67#3
```
