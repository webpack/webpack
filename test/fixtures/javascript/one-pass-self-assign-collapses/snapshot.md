## tokenizes: tokens

```
comment[0,71|2,71|0,2]// function[72,80] name[81,87] ([87,88] name[88,93] )[93,94] {[95,96] var[98,101] name[102,107] =[108,109] num[110,111] /[112,113] name[114,119] ;[119,120] return[122,128] ([129,130] name[130,135] =[136,137] name[138,143] )[143,144] ;[144,145] }[146,147] function[148,156] name[157,165] ([165,166] name[166,171] )[171,172] {[173,174] var[176,179] name[180,187] =[188,189] name[190,195] *[196,197] num[198,199] ;[199,200] var[202,205] name[206,210] =[211,212] ([213,214] name[214,221] =[222,223] name[224,231] )[231,232] ;[232,233] return[235,241] name[242,246] ;[246,247] }[248,249] comment[250,310|252,310|250,252]// function[311,319] name[320,325] ([325,326] name[326,331] )[331,332] {[333,334] var[336,339] name[340,344] =[345,346] name[347,352] +/-[353,354] num[355,356] ;[356,357] return[359,365] ([366,367] name[367,371] =[372,373] name[374,378] )[378,379] +/-[380,381] name[382,386] ;[386,387] }[388,389] function[390,398] name[399,407] ([407,408] name[408,413] )[413,414] {[415,416] var[418,421] name[422,425] =[426,427] name[428,433] +/-[434,435] num[436,437] ;[437,438] return[440,446] ([447,448] name[448,451] _=[452,454] name[455,458] )[458,459] ;[459,460] }[461,462] function[463,471] name[472,477] ([477,478] name[478,483] ,[483,484] name[485,489] )[489,490] {[491,492] var[494,497] name[498,502] =[503,504] name[505,510] +/-[511,512] num[513,514] ;[514,515] return[517,523] [[524,525] ([525,526] name[526,530] =[531,532] name[533,537] )[537,538] ,[538,539] name[540,544] ][544,545] ;[545,546] }[547,548] name[549,556] .[556,557] name[557,560] ([560,561] name[561,567] ([567,568] num[568,569] )[569,570] ,[570,571] name[572,580] ([580,581] num[581,582] )[582,583] ,[583,584] name[585,590] ([590,591] num[591,592] )[592,593] ,[593,594] name[595,603] ([603,604] num[604,605] )[605,606] ,[606,607] name[608,613] ([613,614] num[614,615] ,[615,616] num[617,618] )[618,619] )[619,620] ;[620,621] end=622
```

## parses: tree

```
Program[0,622] sourceType="module"
  body[0]: FunctionDeclaration[72,147]
    id: Identifier[81,87] name="divide"
    params: Identifier[88,93] name="count"
    body: BlockStatement[95,147]
      body[0]: VariableDeclaration[98,120] kind="var"
        declarations: VariableDeclarator[102,119]
          id: Identifier[102,107] name="share"
          init: BinaryExpression[110,119] operator="/"
            left: Literal[110,111] value=3 raw="3"
            right: Identifier[114,119] name="count"
      body[1]: ReturnStatement[122,145]
        argument: AssignmentExpression[130,143] operator="="
          left: Identifier[130,135] name="share"
          right: Identifier[138,143] name="share"
  body[1]: FunctionDeclaration[148,249]
    id: Identifier[157,165] name="declared"
    params: Identifier[166,171] name="value"
    body: BlockStatement[173,249]
      body[0]: VariableDeclaration[176,200] kind="var"
        declarations: VariableDeclarator[180,199]
          id: Identifier[180,187] name="tripled"
          init: BinaryExpression[190,199] operator="*"
            left: Identifier[190,195] name="value"
            right: Literal[198,199] value=3 raw="3"
      body[1]: VariableDeclaration[202,233] kind="var"
        declarations: VariableDeclarator[206,232]
          id: Identifier[206,210] name="copy"
          init: AssignmentExpression[214,231] operator="="
            left: Identifier[214,221] name="tripled"
            right: Identifier[224,231] name="tripled"
      body[2]: ReturnStatement[235,247]
        argument: Identifier[242,246] name="copy"
  body[2]: FunctionDeclaration[311,389]
    id: Identifier[320,325] name="again"
    params: Identifier[326,331] name="value"
    body: BlockStatement[333,389]
      body[0]: VariableDeclaration[336,357] kind="var"
        declarations: VariableDeclarator[340,356]
          id: Identifier[340,344] name="kept"
          init: BinaryExpression[347,356] operator="+"
            left: Identifier[347,352] name="value"
            right: Literal[355,356] value=1 raw="1"
      body[1]: ReturnStatement[359,387]
        argument: BinaryExpression[366,386] operator="+"
          left: AssignmentExpression[367,378] operator="="
            left: Identifier[367,371] name="kept"
            right: Identifier[374,378] name="kept"
          right: Identifier[382,386] name="kept"
  body[3]: FunctionDeclaration[390,462]
    id: Identifier[399,407] name="compound"
    params: Identifier[408,413] name="value"
    body: BlockStatement[415,462]
      body[0]: VariableDeclaration[418,438] kind="var"
        declarations: VariableDeclarator[422,437]
          id: Identifier[422,425] name="sum"
          init: BinaryExpression[428,437] operator="+"
            left: Identifier[428,433] name="value"
            right: Literal[436,437] value=1 raw="1"
      body[1]: ReturnStatement[440,460]
        argument: AssignmentExpression[448,458] operator="+="
          left: Identifier[448,451] name="sum"
          right: Identifier[455,458] name="sum"
  body[4]: FunctionDeclaration[463,548]
    id: Identifier[472,477] name="other"
    params[0]: Identifier[478,483] name="value"
    params[1]: Identifier[485,489] name="next"
    body: BlockStatement[491,548]
      body[0]: VariableDeclaration[494,515] kind="var"
        declarations: VariableDeclarator[498,514]
          id: Identifier[498,502] name="kept"
          init: BinaryExpression[505,514] operator="+"
            left: Identifier[505,510] name="value"
            right: Literal[513,514] value=1 raw="1"
      body[1]: ReturnStatement[517,546]
        argument: ArrayExpression[524,545]
          elements[0]: AssignmentExpression[526,537] operator="="
            left: Identifier[526,530] name="kept"
            right: Identifier[533,537] name="next"
          elements[1]: Identifier[540,544] name="kept"
  body[5]: ExpressionStatement[549,621]
    expression: CallExpression[549,620]
      callee: MemberExpression[549,560]
        object: Identifier[549,556] name="console"
        property: Identifier[557,560] name="log"
      arguments[0]: CallExpression[561,570]
        callee: Identifier[561,567] name="divide"
        arguments: Literal[568,569] value=2 raw="2"
      arguments[1]: CallExpression[572,583]
        callee: Identifier[572,580] name="declared"
        arguments: Literal[581,582] value=2 raw="2"
      arguments[2]: CallExpression[585,593]
        callee: Identifier[585,590] name="again"
        arguments: Literal[591,592] value=1 raw="1"
      arguments[3]: CallExpression[595,606]
        callee: Identifier[595,603] name="compound"
        arguments: Literal[604,605] value=1 raw="1"
      arguments[4]: CallExpression[608,619]
        callee: Identifier[608,613] name="other"
        arguments[0]: Literal[614,615] value=1 raw="1"
        arguments[1]: Literal[617,618] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function divide(count) {
  var share = 3 / count;
  return share = share;
}
function declared(value) {
  var tripled = value * 3;
  var copy = tripled = tripled;
  return copy;
}
function again(value) {
  var kept = value + 1;
  return (kept = kept) + kept;
}
function compound(value) {
  var sum = value + 1;
  return sum += sum;
}
function other(value, next) {
  var kept = value + 1;
  return [kept = next, kept];
}
console.log(divide(2), declared(2), again(1), compound(1), other(1, 5));
```

## prints {"mode":"minify"}: code

```
function divide(count){var share=3/count;return share=share}function declared(value){var tripled=value*3;var copy=tripled=tripled;return copy}function again(value){var kept=value+1;return(kept=kept)+kept}function compound(value){var sum=value+1;return sum+=sum}function other(value,next){var kept=value+1;return[kept=next,kept]}console.log(divide(2),declared(2),again(1),compound(1),other(1,5));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function divide(count){return 3/count}function declared(value){return value*3}function again(value){var kept=value+1;return(kept=kept)+kept}function compound(value){var sum=value+1;return sum+sum}function other(value,next){var kept=value+1;return[kept=next,kept]}console.log(divide(2),declared(2),again(1),compound(1),other(1,5));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
console.log(3/2,6,function(){var r=2;return(r=r)+r}(),function(){var r=2;return r+r}(),function(){var t=2;return[t=5,t]}());
```

## prints {"mode":"copy"}: code

```
// `x=x` printing as its read takes the value a declarator before sets.
function divide(count) {
	var share = 3 / count;
	return (share = share);
}
function declared(value) {
	var tripled = value * 3;
	var copy = (tripled = tripled);
	return copy;
}
// One read again, or set to something else, keeps the name.
function again(value) {
	var kept = value + 1;
	return (kept = kept) + kept;
}
function compound(value) {
	var sum = value + 1;
	return (sum += sum);
}
function other(value, next) {
	var kept = value + 1;
	return [(kept = next), kept];
}
console.log(divide(2), declared(2), again(1), compound(1), other(1, 5));

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"returnedWriteData"}}: code

```
console.log(3/2,6,function(){var r=2;return(r=r)+r}(),4,function(){var t=2;return[t=5,t]}());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"returnedWriteData"}}: check

```
{"profiles":66,"actualScript":33,"actualModule":33,"recovered":true}
```
