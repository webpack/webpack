## tokenizes: tokens

```
var[5,8] name[9,14] =[15,16] ([17,18] )[18,19] =>[20,22] {[23,24] name[30,33] name[34,35] =[36,37] num[38,39] ;[39,40] var[46,49] name[50,51] =[52,53] num[54,56] ;[56,57] name[63,70] .[70,71] name[71,74] ([74,75] name[75,76] )[76,77] ;[77,78] }[83,84] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: VariableDeclaration[5,84] kind="var"
    declarations: VariableDeclarator[9,84]
      id: Identifier[9,14] name="arrow"
      init: ArrowFunctionExpression[17,84]
        body: BlockStatement[23,84]
          body[0]: VariableDeclaration[30,40] kind="let"
            declarations: VariableDeclarator[34,39]
              id: Identifier[34,35] name="i"
              init: Literal[38,39] value=0 raw="0"
          body[1]: VariableDeclaration[46,57] kind="var"
            declarations: VariableDeclarator[50,56]
              id: Identifier[50,51] name="j"
              init: Literal[54,56] value=20 raw="20"
          body[2]: ExpressionStatement[63,78]
            expression: CallExpression[63,77]
              callee: MemberExpression[63,74]
                object: Identifier[63,70] name="console"
                property: Identifier[71,74] name="log"
              arguments: Identifier[75,76] name="i"
```

## prints {"mode":"beautify"}: code

```
var arrow = () => {
  let i = 0;
  var j = 20;
  console.log(i);
};
```

## prints {"mode":"minify"}: code

```
var arrow=()=>{let i=0;var j=20;console.log(i)};
```

## prints {"mode":"copy"}: code

```

				var arrow = () => {
					let i = 0;
					var j = 20;
					console.log(i);
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    arrow [9,14] <- 9#1
    #2 function ArrowFunctionExpression@17
      i [34,35] <- 34#2 75#2
      j [50,51] <- 50#2
free: console 63#2
```
