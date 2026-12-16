## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] while[11,16] ([17,18] ++/--[18,20] name[20,21] </>/<=/>=[22,23] num[24,25] )[25,26] {[27,28] if[30,32] ([33,34] name[34,35] %[36,37] num[38,39] )[39,40] if[41,43] ([44,45] name[45,46] </>/<=/>=[47,48] num[49,50] )[50,51] name[52,59] .[59,60] name[60,63] ([63,64] name[64,65] )[65,66] ;[66,67] if[69,71] ([72,73] name[73,74] ==/!=/===/!==[75,78] num[79,80] )[80,81] break[82,87] ;[87,88] }[89,90] name[91,98] .[98,99] name[99,102] ([102,103] name[103,104] )[104,105] ;[105,106] name[107,110] name[111,116] =[117,118] [[119,120] ][120,121] ;[121,122] name[123,126] name[127,132] =[133,134] num[135,136] ;[136,137] while[138,143] ([144,145] ++/--[145,147] name[147,152] </>/<=/>=[153,154] num[155,156] )[156,157] {[158,159] if[161,163] ([164,165] name[165,170] %[171,172] num[173,174] )[174,175] if[176,178] ([179,180] name[180,185] </>/<=/>=[186,187] num[188,189] )[189,190] ([191,192] ([192,193] )[193,194] =>[195,197] {[198,199] name[202,207] .[207,208] name[208,212] ([212,213] name[213,218] )[218,219] ;[219,220] name[223,228] .[228,229] name[229,233] ([233,234] +/-[234,235] name[235,240] )[240,241] ;[241,242] }[244,245] )[245,246] ([246,247] )[247,248] ;[248,249] if[251,253] ([254,255] name[255,260] ==/!=/===/!==[261,264] num[265,266] )[266,267] break[268,273] ;[273,274] }[275,276] name[277,284] .[284,285] name[285,288] ([288,289] name[289,294] .[294,295] name[295,299] ([299,300] string[300,303|301,302]="," )[303,304] )[304,305] ;[305,306] end=307
```

## parses: tree

```
Program[0,307] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="i"
      init: Literal[8,9] value=0 raw="0"
  body[1]: WhileStatement[11,90]
    test: BinaryExpression[18,25] operator="<"
      left: UpdateExpression[18,21] prefix operator="++"
        argument: Identifier[20,21] name="i"
      right: Literal[24,25] value=8 raw="8"
    body: BlockStatement[27,90]
      body[0]: IfStatement[30,67]
        test: BinaryExpression[34,39] operator="%"
          left: Identifier[34,35] name="i"
          right: Literal[38,39] value=2 raw="2"
        consequent: IfStatement[41,67]
          test: BinaryExpression[45,50] operator=">"
            left: Identifier[45,46] name="i"
            right: Literal[49,50] value=2 raw="2"
          consequent: ExpressionStatement[52,67]
            expression: CallExpression[52,66]
              callee: MemberExpression[52,63]
                object: Identifier[52,59] name="console"
                property: Identifier[60,63] name="log"
              arguments: Identifier[64,65] name="i"
      body[1]: IfStatement[69,88]
        test: BinaryExpression[73,80] operator="==="
          left: Identifier[73,74] name="i"
          right: Literal[79,80] value=5 raw="5"
        consequent: BreakStatement[82,88]
  body[2]: ExpressionStatement[91,106]
    expression: CallExpression[91,105]
      callee: MemberExpression[91,102]
        object: Identifier[91,98] name="console"
        property: Identifier[99,102] name="log"
      arguments: Identifier[103,104] name="i"
  body[3]: VariableDeclaration[107,122] kind="let"
    declarations: VariableDeclarator[111,121]
      id: Identifier[111,116] name="calls"
      init: ArrayExpression[119,121]
  body[4]: VariableDeclaration[123,137] kind="let"
    declarations: VariableDeclarator[127,136]
      id: Identifier[127,132] name="count"
      init: Literal[135,136] value=0 raw="0"
  body[5]: WhileStatement[138,276]
    test: BinaryExpression[145,156] operator="<"
      left: UpdateExpression[145,152] prefix operator="++"
        argument: Identifier[147,152] name="count"
      right: Literal[155,156] value=7 raw="7"
    body: BlockStatement[158,276]
      body[0]: IfStatement[161,249]
        test: BinaryExpression[165,174] operator="%"
          left: Identifier[165,170] name="count"
          right: Literal[173,174] value=2 raw="2"
        consequent: IfStatement[176,249]
          test: BinaryExpression[180,189] operator="<"
            left: Identifier[180,185] name="count"
            right: Literal[188,189] value=4 raw="4"
          consequent: ExpressionStatement[191,249]
            expression: CallExpression[191,248]
              callee: ArrowFunctionExpression[192,245]
                body: BlockStatement[198,245]
                  body[0]: ExpressionStatement[202,220]
                    expression: CallExpression[202,219]
                      callee: MemberExpression[202,212]
                        object: Identifier[202,207] name="calls"
                        property: Identifier[208,212] name="push"
                      arguments: Identifier[213,218] name="count"
                  body[1]: ExpressionStatement[223,242]
                    expression: CallExpression[223,241]
                      callee: MemberExpression[223,233]
                        object: Identifier[223,228] name="calls"
                        property: Identifier[229,233] name="push"
                      arguments: UnaryExpression[234,240] prefix operator="-"
                        argument: Identifier[235,240] name="count"
      body[1]: IfStatement[251,274]
        test: BinaryExpression[255,266] operator="==="
          left: Identifier[255,260] name="count"
          right: Literal[265,266] value=5 raw="5"
        consequent: BreakStatement[268,274]
  body[6]: ExpressionStatement[277,306]
    expression: CallExpression[277,305]
      callee: MemberExpression[277,288]
        object: Identifier[277,284] name="console"
        property: Identifier[285,288] name="log"
      arguments: CallExpression[289,304]
        callee: MemberExpression[289,299]
          object: Identifier[289,294] name="calls"
          property: Identifier[295,299] name="join"
        arguments: Literal[300,303] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
let i = 0;
while (++i < 8) {
  if (i % 2) if (i > 2) console.log(i);
  if (i === 5) break;
}
console.log(i);
let calls = [];
let count = 0;
while (++count < 7) {
  if (count % 2) if (count < 4) (
    () => {
      calls.push(count);
      calls.push(-count);
    }
  )();
  if (count === 5) break;
}
console.log(calls.join(","));
```

## prints {"mode":"minify"}: code

```
let i=0;while(++i<8){if(i%2)if(i>2)console.log(i);if(i===5)break}console.log(i);let calls=[];let count=0;while(++count<7){if(count%2)if(count<4)(()=>{calls.push(count);calls.push(-count)})();if(count===5)break}console.log(calls.join(","));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
let i=0;for(;++i<8&&(i%2&&i>2&&console.log(i),i!==5););console.log(i);let calls=[],count=0;for(;++count<7&&(count%2&&count<4&&(calls.push(count),calls.push(-count)),count!==5););console.log(calls.join(","));
```

## prints {"mode":"copy"}: code

```
let i = 0;
while (++i < 8) {
	if (i % 2) if (i > 2) console.log(i);
	if (i === 5) break;
}
console.log(i);
let calls = [];
let count = 0;
while (++count < 7) {
	if (count % 2) if (count < 4) (() => {
		calls.push(count);
		calls.push(-count);
	})();
	if (count === 5) break;
}
console.log(calls.join(","));

```
