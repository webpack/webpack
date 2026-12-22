## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] name[25,28] name[29,30] =[31,32] num[33,35] ;[35,36] name[42,45] name[46,49] =[50,51] {[52,53] }[53,54] ;[54,55] for[61,64] ([65,66] name[66,69] {[70,71] name[72,73] ,[73,74] name[75,76] ,[76,77] name[78,79] }[80,81] =[82,83] name[84,87] ;[87,88] name[89,90] </>/<=/>=[91,92] name[93,97] ;[97,98] ++/--[99,101] name[101,102] )[102,103] {[104,105] name[112,119] .[119,120] name[120,123] ([123,124] name[124,125] ,[125,126] name[127,128] ,[128,129] name[130,131] )[131,132] ;[132,133] }[139,140] }[145,146] ([146,147] )[147,148] )[148,149] ;[149,150] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body: ExpressionStatement[5,150]
    expression: CallExpression[6,148]
      callee: FunctionExpression[6,146]
        body: BlockStatement[18,146]
          body[0]: VariableDeclaration[25,36] kind="let"
            declarations: VariableDeclarator[29,35]
              id: Identifier[29,30] name="i"
              init: Literal[33,35] value=20 raw="20"
          body[1]: VariableDeclaration[42,55] kind="let"
            declarations: VariableDeclarator[46,54]
              id: Identifier[46,49] name="obj"
              init: ObjectExpression[52,54]
          body[2]: ForStatement[61,140]
            init: VariableDeclaration[66,87] kind="let"
              declarations: VariableDeclarator[70,87]
                id: ObjectPattern[70,81]
                  properties[0]: Property[72,73] shorthand kind="init"
                    key: Identifier[72,73] name="i"
                    value: Identifier[72,73] name="i"
                  properties[1]: Property[75,76] shorthand kind="init"
                    key: Identifier[75,76] name="j"
                    value: Identifier[75,76] name="j"
                  properties[2]: Property[78,79] shorthand kind="init"
                    key: Identifier[78,79] name="k"
                    value: Identifier[78,79] name="k"
                init: Identifier[84,87] name="obj"
            test: BinaryExpression[89,97] operator="<"
              left: Identifier[89,90] name="i"
              right: Identifier[93,97] name="okok"
            update: UpdateExpression[99,102] prefix operator="++"
              argument: Identifier[101,102] name="i"
            body: BlockStatement[104,140]
              body: ExpressionStatement[112,133]
                expression: CallExpression[112,132]
                  callee: MemberExpression[112,123]
                    object: Identifier[112,119] name="console"
                    property: Identifier[120,123] name="log"
                  arguments[0]: Identifier[124,125] name="i"
                  arguments[1]: Identifier[127,128] name="j"
                  arguments[2]: Identifier[130,131] name="k"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    let i = 20;
    let obj = {};
    for (let { i, j, k } = obj; i < okok; ++i) {
      console.log(i, j, k);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){let i=20;let obj={};for(let{i,j,k}=obj;i<okok;++i){console.log(i,j,k)}})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					let i = 20;
					let obj = {};
					for (let { i, j, k } = obj; i < okok; ++i) {
						console.log(i, j, k);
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
      obj [46,49] <- 46#2 84#3
      #3 for ForStatement@61
        i [72,73] <- 72#3 89#3 101#3 124#3
        j [75,76] <- 75#3 127#3
        k [78,79] <- 78#3 130#3
free: okok 93#3, console 112#3
shorthands: 72 75 78
```
