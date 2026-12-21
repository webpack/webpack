## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] name[25,28] name[29,30] ,[30,31] name[32,33] ,[33,34] name[35,36] ;[36,37] function[43,51] name[52,59] ([59,60] )[60,61] {[62,63] }[64,65] name[71,74] name[75,83] =[84,85] name[86,93] `[93,94] template[94,102] ${[102,104] name[104,105] }[105,106] template[106,111] ${[111,113] name[113,114] }[114,115] template[115,115] `[115,116] return[122,128] name[129,137] ;[137,138] }[143,144] ([144,145] )[145,146] )[146,147] ;[147,148] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body: ExpressionStatement[5,148]
    expression: CallExpression[6,146]
      callee: FunctionExpression[6,144]
        body: BlockStatement[18,144]
          body[0]: VariableDeclaration[25,37] kind="let"
            declarations[0]: VariableDeclarator[29,30]
              id: Identifier[29,30] name="i"
            declarations[1]: VariableDeclarator[32,33]
              id: Identifier[32,33] name="j"
            declarations[2]: VariableDeclarator[35,36]
              id: Identifier[35,36] name="k"
          body[1]: FunctionDeclaration[43,65]
            id: Identifier[52,59] name="testing"
            body: BlockStatement[62,65]
          body[2]: VariableDeclaration[71,116] kind="let"
            declarations: VariableDeclarator[75,116]
              id: Identifier[75,83] name="template"
              init: TaggedTemplateExpression[86,116]
                tag: Identifier[86,93] name="testing"
                quasi: TemplateLiteral[93,116]
                  quasis[0]: TemplateElement[94,102] value={"raw":"testing ","cooked":"testing "}
                  quasis[1]: TemplateElement[106,111] value={"raw":" and ","cooked":" and "}
                  quasis[2]: TemplateElement[115,115] value={"raw":"","cooked":""} tail
                  expressions[0]: Identifier[104,105] name="i"
                  expressions[1]: Identifier[113,114] name="j"
          body[3]: ReturnStatement[122,138]
            argument: Identifier[129,137] name="template"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    let i, j, k;
    function testing() {}
    let template = testing`testing ${i} and ${j}`;
    return template;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){let i,j,k;function testing(){}let template=testing`testing ${i} and ${j}`;return template})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					let i, j, k;
					function testing() { }
					let template = testing`testing ${i} and ${j}`
					return template;
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      i [29,30] <- 104#2
      j [32,33] <- 113#2
      k [35,36]
      testing [52,59] <- 86#2
      template [75,83] <- 75#2 129#2
      #3 function FunctionDeclaration@43
        arguments
```
