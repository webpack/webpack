## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] const[25,30] name[31,41] =[42,43] num[44,45] ;[45,46] try[52,55] {[56,57] }[63,64] catch[65,70] ([71,72] {[72,73] name[74,81] ,[81,82] name[83,85] =[86,87] name[88,98] ,[98,99] name[100,104] :[104,105] [[106,107] name[107,111] ,[111,112] name[113,117] ][117,118] }[119,120] )[120,121] {[122,123] }[129,130] }[135,136] ([136,137] )[137,138] )[138,139] ;[139,140] end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
  body: ExpressionStatement[5,140]
    expression: CallExpression[6,138]
      callee: FunctionExpression[6,136]
        body: BlockStatement[18,136]
          body[0]: VariableDeclaration[25,46] kind="const"
            declarations: VariableDeclarator[31,45]
              id: Identifier[31,41] name="default_id"
              init: Literal[44,45] value=0 raw="0"
          body[1]: TryStatement[52,130]
            block: BlockStatement[56,64]
            handler: CatchClause[65,130]
              param: ObjectPattern[72,120]
                properties[0]: Property[74,81] shorthand kind="init"
                  key: Identifier[74,81] name="message"
                  value: Identifier[74,81] name="message"
                properties[1]: Property[83,98] shorthand kind="init"
                  key: Identifier[83,85] name="id"
                  value: AssignmentPattern[83,98]
                    left: Identifier[83,85] name="id"
                    right: Identifier[88,98] name="default_id"
                properties[2]: Property[100,118] kind="init"
                  key: Identifier[100,104] name="args"
                  value: ArrayPattern[106,118]
                    elements[0]: Identifier[107,111] name="arg1"
                    elements[1]: Identifier[113,117] name="arg2"
              body: BlockStatement[122,130]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const default_id = 0;
    try {} catch ({ message, id = default_id, args: [arg1, arg2] }) {}
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const default_id=0;try{}catch({message,id=default_id,args:[arg1,arg2]}){}})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					const default_id = 0;
					try {
					} catch ({ message, id = default_id, args: [arg1, arg2] }) {
					}
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      default_id [31,41] <- 31#2 88#3
      #3 catch CatchClause@65
        message [74,81]
        id [83,85] <- 83#3
        arg1 [107,111]
        arg2 [113,117]
shorthands: 74 83
```
