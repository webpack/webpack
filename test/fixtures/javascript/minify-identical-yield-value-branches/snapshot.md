## tokenizes: tokens

```
function[0,8] *[8,9] name[10,14] ([14,15] )[15,16] {[17,18] return[20,26] ([27,28] name[28,33] string[34,40|35,39]="test" )[40,41] ?[42,43] name[44,49] string[50,57|51,56]="value" :[58,59] name[60,65] string[66,73|67,72]="value" ;[73,74] }[75,76] for[77,80] ([81,82] const[82,87] name[88,94] name[95,97] [[98,99] true[99,103] ,[103,104] false[105,110] ][110,111] )[111,112] {[113,114] const[116,121] name[122,130] =[131,132] name[133,137] ([137,138] )[138,139] ;[139,140] name[142,149] .[149,150] name[150,153] ([153,154] name[154,162] .[162,163] name[163,167] ([167,168] )[168,169] .[169,170] name[170,175] )[175,176] ;[176,177] name[179,186] .[186,187] name[187,190] ([190,191] name[191,199] .[199,200] name[200,204] ([204,205] name[205,211] )[211,212] .[212,213] name[213,218] )[218,219] ;[219,220] name[222,229] .[229,230] name[230,233] ([233,234] name[234,242] .[242,243] name[243,247] ([247,248] string[248,256|249,255]="result" )[256,257] .[257,258] name[258,263] )[263,264] ;[264,265] }[266,267] const[268,273] name[274,280] =[281,282] name[283,287] ([287,288] )[288,289] ;[289,290] name[291,297] .[297,298] name[298,302] ([302,303] )[303,304] ;[304,305] try[306,309] {[310,311] name[313,319] .[319,320] throw[320,325] ([325,326] new[326,329] name[330,335] ([335,336] string[336,342|337,341]="stop" )[342,343] )[343,344] ;[344,345] }[346,347] catch[348,353] ([354,355] name[355,360] )[360,361] {[362,363] name[365,372] .[372,373] name[373,376] ([376,377] name[377,382] .[382,383] name[383,390] )[390,391] ;[391,392] }[393,394] end=395
```

## parses: tree

```
Program[0,395] sourceType="module"
  body[0]: FunctionDeclaration[0,76] generator
    id: Identifier[10,14] name="same"
    body: BlockStatement[17,76]
      body: ReturnStatement[20,74]
        argument: ConditionalExpression[27,73]
          test: YieldExpression[28,40]
            argument: Literal[34,40] value="test" raw="\"test\""
          consequent: YieldExpression[44,57]
            argument: Literal[50,57] value="value" raw="\"value\""
          alternate: YieldExpression[60,73]
            argument: Literal[66,73] value="value" raw="\"value\""
  body[1]: ForOfStatement[77,267]
    left: VariableDeclaration[82,94] kind="const"
      declarations: VariableDeclarator[88,94]
        id: Identifier[88,94] name="answer"
    right: ArrayExpression[98,111]
      elements[0]: Literal[99,103] value=true raw="true"
      elements[1]: Literal[105,110] value=false raw="false"
    body: BlockStatement[113,267]
      body[0]: VariableDeclaration[116,140] kind="const"
        declarations: VariableDeclarator[122,139]
          id: Identifier[122,130] name="iterator"
          init: CallExpression[133,139]
            callee: Identifier[133,137] name="same"
      body[1]: ExpressionStatement[142,177]
        expression: CallExpression[142,176]
          callee: MemberExpression[142,153]
            object: Identifier[142,149] name="console"
            property: Identifier[150,153] name="log"
          arguments: MemberExpression[154,175]
            object: CallExpression[154,169]
              callee: MemberExpression[154,167]
                object: Identifier[154,162] name="iterator"
                property: Identifier[163,167] name="next"
            property: Identifier[170,175] name="value"
      body[2]: ExpressionStatement[179,220]
        expression: CallExpression[179,219]
          callee: MemberExpression[179,190]
            object: Identifier[179,186] name="console"
            property: Identifier[187,190] name="log"
          arguments: MemberExpression[191,218]
            object: CallExpression[191,212]
              callee: MemberExpression[191,204]
                object: Identifier[191,199] name="iterator"
                property: Identifier[200,204] name="next"
              arguments: Identifier[205,211] name="answer"
            property: Identifier[213,218] name="value"
      body[3]: ExpressionStatement[222,265]
        expression: CallExpression[222,264]
          callee: MemberExpression[222,233]
            object: Identifier[222,229] name="console"
            property: Identifier[230,233] name="log"
          arguments: MemberExpression[234,263]
            object: CallExpression[234,257]
              callee: MemberExpression[234,247]
                object: Identifier[234,242] name="iterator"
                property: Identifier[243,247] name="next"
              arguments: Literal[248,256] value="result" raw="\"result\""
            property: Identifier[258,263] name="value"
  body[2]: VariableDeclaration[268,290] kind="const"
    declarations: VariableDeclarator[274,289]
      id: Identifier[274,280] name="thrown"
      init: CallExpression[283,289]
        callee: Identifier[283,287] name="same"
  body[3]: ExpressionStatement[291,305]
    expression: CallExpression[291,304]
      callee: MemberExpression[291,302]
        object: Identifier[291,297] name="thrown"
        property: Identifier[298,302] name="next"
  body[4]: TryStatement[306,394]
    block: BlockStatement[310,347]
      body: ExpressionStatement[313,345]
        expression: CallExpression[313,344]
          callee: MemberExpression[313,325]
            object: Identifier[313,319] name="thrown"
            property: Identifier[320,325] name="throw"
          arguments: NewExpression[326,343]
            callee: Identifier[330,335] name="Error"
            arguments: Literal[336,342] value="stop" raw="\"stop\""
    handler: CatchClause[348,394]
      param: Identifier[355,360] name="error"
      body: BlockStatement[362,394]
        body: ExpressionStatement[365,392]
          expression: CallExpression[365,391]
            callee: MemberExpression[365,376]
              object: Identifier[365,372] name="console"
              property: Identifier[373,376] name="log"
            arguments: MemberExpression[377,390]
              object: Identifier[377,382] name="error"
              property: Identifier[383,390] name="message"
```

## prints {"mode":"beautify"}: code

```
function* same() {
  return (yield "test") ? yield "value" : yield "value";
}
for (const answer of [true, false]) {
  const iterator = same();
  console.log(iterator.next().value);
  console.log(iterator.next(answer).value);
  console.log(iterator.next("result").value);
}
const thrown = same();
thrown.next();
try {
  thrown.throw(new Error("stop"));
} catch (error) {
  console.log(error.message);
}
```

## prints {"mode":"minify"}: code

```
function*same(){return(yield"test")?yield"value":yield"value"}for(const answer of[true,false]){const iterator=same();console.log(iterator.next().value);console.log(iterator.next(answer).value);console.log(iterator.next("result").value)}const thrown=same();thrown.next();try{thrown.throw(new Error("stop"))}catch(error){console.log(error.message)}
```

## prints {"mode":"copy"}: code

```
function* same() {
	return (yield "test") ? yield "value" : yield "value";
}
for (const answer of [true, false]) {
	const iterator = same();
	console.log(iterator.next().value);
	console.log(iterator.next(answer).value);
	console.log(iterator.next("result").value);
}
const thrown = same();
thrown.next();
try {
	thrown.throw(new Error("stop"));
} catch (error) {
	console.log(error.message);
}

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function*same(){return yield"test",yield"value"}for(let answer of[!0,!1]){let iterator=same();console.log(iterator.next().value),console.log(iterator.next(answer).value),console.log(iterator.next("result").value)}const thrown=same();thrown.next();try{thrown.throw(Error("stop"))}catch(error){console.log(error.message)}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function*same(){return yield"test",yield"value"}for(let e of[!0,!1]){let o=same();console.log(o.next().value),console.log(o.next(e).value),console.log(o.next("result").value)}const thrown=same();thrown.next();try{thrown.throw(Error("stop"))}catch(e){console.log(e.message)}
```
