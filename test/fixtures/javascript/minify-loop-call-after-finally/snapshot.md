## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] try[21,24] {[25,26] return[29,35] ;[35,36] }[38,39] finally[40,47] {[48,49] name[52,59] ([59,60] )[60,61] ;[61,62] return[65,71] ;[71,72] }[74,75] }[76,77] for[78,81] ([82,83] ;[83,84] ;[84,85] )[85,86] {[87,88] try[90,93] {[94,95] continue[98,106] ;[106,107] }[109,110] catch[111,116] ([117,118] name[118,123] )[123,124] {[125,126] name[129,136] .[136,137] name[137,140] ([140,141] name[141,146] )[146,147] ;[147,148] }[150,151] finally[152,159] {[160,161] name[164,170] ([170,171] )[171,172] ;[172,173] continue[176,184] ;[184,185] }[187,188] }[189,190] end=191
```

## parses: tree

```
Program[0,191] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,15] name="finish"
    body: BlockStatement[18,77]
      body: TryStatement[21,75]
        block: BlockStatement[25,39]
          body: ReturnStatement[29,36]
        finalizer: BlockStatement[48,75]
          body[0]: ExpressionStatement[52,62]
            expression: CallExpression[52,61]
              callee: Identifier[52,59] name="missing"
          body[1]: ReturnStatement[65,72]
  body[1]: ForStatement[78,190]
    body: BlockStatement[87,190]
      body: TryStatement[90,188]
        block: BlockStatement[94,110]
          body: ContinueStatement[98,107]
        handler: CatchClause[111,151]
          param: Identifier[118,123] name="error"
          body: BlockStatement[125,151]
            body: ExpressionStatement[129,148]
              expression: CallExpression[129,147]
                callee: MemberExpression[129,140]
                  object: Identifier[129,136] name="console"
                  property: Identifier[137,140] name="log"
                arguments: Identifier[141,146] name="error"
        finalizer: BlockStatement[160,188]
          body[0]: ExpressionStatement[164,173]
            expression: CallExpression[164,172]
              callee: Identifier[164,170] name="finish"
          body[1]: ContinueStatement[176,185]
```

## prints {"mode":"beautify"}: code

```
function finish() {
  try {
    return;
  } finally {
    missing();
    return;
  }
}
for (;;) {
  try {
    continue;
  } catch (error) {
    console.log(error);
  } finally {
    finish();
    continue;
  }
}
```

## prints {"mode":"minify"}: code

```
function finish(){try{return}finally{missing();return}}for(;;){try{continue}catch(error){console.log(error)}finally{finish();continue}}
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
function finish(){missing()}for(;;)finish();
```

## prints {"mode":"copy"}: code

```
function finish() {
	try {
		return;
	} finally {
		missing();
		return;
	}
}
for (;;) {
	try {
		continue;
	} catch (error) {
		console.log(error);
	} finally {
		finish();
		continue;
	}
}

```
