## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] try[25,28] {[29,30] }[36,37] catch[38,43] ([44,45] name[45,46] )[46,47] {[48,49] }[55,56] }[61,62] ([62,63] )[63,64] )[64,65] ;[65,66] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[5,66]
    expression: CallExpression[6,64]
      callee: FunctionExpression[6,62]
        body: BlockStatement[18,62]
          body: TryStatement[25,56]
            block: BlockStatement[29,37]
            handler: CatchClause[38,56]
              param: Identifier[45,46] name="e"
              body: BlockStatement[48,56]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    try {} catch (e) {}
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){try{}catch(e){}})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					try {
					} catch (e) {
					}
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      #3 catch CatchClause@38
        e [45,46]
```
