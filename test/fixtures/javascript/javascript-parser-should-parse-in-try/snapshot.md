## tokenizes: tokens

```
try[0,3] {[4,5] name[11,14] .[14,15] name[15,18] ;[18,19] name[25,28] ;[28,29] comment[36,55|38,55|36,38]// function[61,69] name[70,74] ([74,75] name[75,78] )[78,79] {[80,81] name[88,91] .[91,92] name[92,95] ;[95,96] name[103,106] ;[106,107] }[113,114] }[119,120] catch[121,126] ([127,128] name[128,131] )[131,132] {[133,134] name[140,143] .[143,144] name[144,147] ;[147,148] name[154,157] ;[157,158] }[163,164] end=164
```

## parses: tree

```
Program[0,164] sourceType="module"
  body: TryStatement[0,164]
    block: BlockStatement[4,120]
      body[0]: ExpressionStatement[11,19]
        expression: MemberExpression[11,18]
          object: Identifier[11,14] name="fgh"
          property: Identifier[15,18] name="sub"
      body[1]: ExpressionStatement[25,29]
        expression: Identifier[25,28] name="fgh"
      body[2]: FunctionDeclaration[61,114]
        id: Identifier[70,74] name="test"
        params: Identifier[75,78] name="ttt"
        body: BlockStatement[80,114]
          body[0]: ExpressionStatement[88,96]
            expression: MemberExpression[88,95]
              object: Identifier[88,91] name="fgh"
              property: Identifier[92,95] name="sub"
          body[1]: ExpressionStatement[103,107]
            expression: Identifier[103,106] name="fgh"
    handler: CatchClause[121,164]
      param: Identifier[128,131] name="err"
      body: BlockStatement[133,164]
        body[0]: ExpressionStatement[140,148]
          expression: MemberExpression[140,147]
            object: Identifier[140,143] name="fgh"
            property: Identifier[144,147] name="sub"
        body[1]: ExpressionStatement[154,158]
          expression: Identifier[154,157] name="fgh"
```

## prints {"mode":"beautify"}: code

```
try {
  fgh.sub;
  fgh;
  function test(ttt) {
    fgh.sub;
    fgh;
  }
} catch (err) {
  fgh.sub;
  fgh;
}
```

## prints {"mode":"minify"}: code

```
try{fgh.sub;fgh;function test(ttt){fgh.sub;fgh}}catch(err){fgh.sub;fgh}
```

## prints {"mode":"copy"}: code

```
try {
					fgh.sub;
					fgh;

					// @ts-expect-error
					function test(ttt) {
						fgh.sub;
						fgh;
					}
				} catch (err) {
					fgh.sub;
					fgh;
				}
```
