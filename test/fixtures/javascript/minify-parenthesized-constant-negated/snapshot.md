## tokenizes: tokens

```
comment[0,69|2,69|0,2]// var[70,73] name[74,77] =[78,79] [[80,81] ][81,82] ;[82,83] function[84,92] name[93,96] ([96,97] name[97,102] )[102,103] {[104,105] name[107,110] .[110,111] name[111,115] ([115,116] string[116,121|117,120]="hit" +/-[122,123] name[124,130] ([130,131] name[131,136] )[136,137] )[137,138] ;[138,139] return[141,147] true[148,152] ;[152,153] }[154,155] function[156,164] name[165,172] ([172,173] )[173,174] {[175,176] var[178,181] name[182,185] =[186,187] num[188,189] ;[189,190] name[192,195] .[195,196] name[196,200] ([200,201] name[201,204] )[204,205] ;[205,206] !/~[208,209] ([209,210] name[210,213] )[213,214] &&[215,217] name[218,221] ([221,222] name[222,225] )[225,226] ;[226,227] return[229,235] name[236,239] ;[239,240] }[241,242] function[243,251] name[252,257] ([257,258] )[258,259] {[260,261] var[263,266] name[267,271] =[272,273] num[274,275] ;[275,276] name[278,281] .[281,282] name[282,286] ([286,287] name[287,291] )[291,292] ;[292,293] ([295,296] name[296,300] )[300,301] &&[302,304] name[305,308] ([308,309] name[309,313] )[313,314] ;[314,315] return[317,323] name[324,328] ;[328,329] }[330,331] function[332,340] name[341,347] ([347,348] )[348,349] {[350,351] var[353,356] name[357,360] =[361,362] num[363,364] ;[364,365] name[367,370] .[370,371] name[371,375] ([375,376] name[376,379] )[379,380] ;[380,381] ([383,384] name[384,387] )[387,388] ||[389,391] name[392,395] ([395,396] name[396,399] )[399,400] ;[400,401] return[403,409] name[410,413] ;[413,414] }[415,416] [[417,418] num[418,419] ][419,420] .[420,421] name[421,428] ([428,429] function[429,437] ([438,439] name[439,444] )[444,445] {[446,447] name[449,452] .[452,453] name[453,457] ([457,458] name[458,464] ([464,465] name[465,472] ([472,473] name[473,478] )[478,479] )[479,480] )[480,481] ;[481,482] name[484,487] .[487,488] name[488,492] ([492,493] name[493,499] ([499,500] name[500,505] ([505,506] name[506,511] )[511,512] )[512,513] )[513,514] ;[514,515] name[517,520] .[520,521] name[521,525] ([525,526] name[526,532] ([532,533] name[533,539] ([539,540] name[540,545] )[545,546] )[546,547] )[547,548] ;[548,549] }[550,551] )[551,552] ;[552,553] name[554,561] .[561,562] name[562,565] ([565,566] name[566,569] .[569,570] name[570,574] ([574,575] )[575,576] )[576,577] ;[577,578] end=579
```

## parses: tree

```
Program[0,579] sourceType="module"
  body[0]: VariableDeclaration[70,83] kind="var"
    declarations: VariableDeclarator[74,82]
      id: Identifier[74,77] name="log"
      init: ArrayExpression[80,82]
  body[1]: FunctionDeclaration[84,155]
    id: Identifier[93,96] name="hit"
    params: Identifier[97,102] name="value"
    body: BlockStatement[104,155]
      body[0]: ExpressionStatement[107,139]
        expression: CallExpression[107,138]
          callee: MemberExpression[107,115]
            object: Identifier[107,110] name="log"
            property: Identifier[111,115] name="push"
          arguments: BinaryExpression[116,137] operator="+"
            left: Literal[116,121] value="hit" raw="\"hit\""
            right: CallExpression[124,137]
              callee: Identifier[124,130] name="String"
              arguments: Identifier[131,136] name="value"
      body[1]: ReturnStatement[141,153]
        argument: Literal[148,152] value=true raw="true"
  body[2]: FunctionDeclaration[156,242]
    id: Identifier[165,172] name="negated"
    body: BlockStatement[175,242]
      body[0]: VariableDeclaration[178,190] kind="var"
        declarations: VariableDeclarator[182,189]
          id: Identifier[182,185] name="one"
          init: Literal[188,189] value=1 raw="1"
      body[1]: ExpressionStatement[192,206]
        expression: CallExpression[192,205]
          callee: MemberExpression[192,200]
            object: Identifier[192,195] name="log"
            property: Identifier[196,200] name="push"
          arguments: Identifier[201,204] name="one"
      body[2]: ExpressionStatement[208,227]
        expression: LogicalExpression[208,226] operator="&&"
          left: UnaryExpression[208,214] prefix operator="!"
            argument: Identifier[210,213] name="one"
          right: CallExpression[218,226]
            callee: Identifier[218,221] name="hit"
            arguments: Identifier[222,225] name="one"
      body[3]: ReturnStatement[229,240]
        argument: Identifier[236,239] name="one"
  body[3]: FunctionDeclaration[243,331]
    id: Identifier[252,257] name="plain"
    body: BlockStatement[260,331]
      body[0]: VariableDeclaration[263,276] kind="var"
        declarations: VariableDeclarator[267,275]
          id: Identifier[267,271] name="none"
          init: Literal[274,275] value=0 raw="0"
      body[1]: ExpressionStatement[278,293]
        expression: CallExpression[278,292]
          callee: MemberExpression[278,286]
            object: Identifier[278,281] name="log"
            property: Identifier[282,286] name="push"
          arguments: Identifier[287,291] name="none"
      body[2]: ExpressionStatement[295,315]
        expression: LogicalExpression[295,314] operator="&&"
          left: Identifier[296,300] name="none"
          right: CallExpression[305,314]
            callee: Identifier[305,308] name="hit"
            arguments: Identifier[309,313] name="none"
      body[3]: ReturnStatement[317,329]
        argument: Identifier[324,328] name="none"
  body[4]: FunctionDeclaration[332,416]
    id: Identifier[341,347] name="either"
    body: BlockStatement[350,416]
      body[0]: VariableDeclaration[353,365] kind="var"
        declarations: VariableDeclarator[357,364]
          id: Identifier[357,360] name="one"
          init: Literal[363,364] value=1 raw="1"
      body[1]: ExpressionStatement[367,381]
        expression: CallExpression[367,380]
          callee: MemberExpression[367,375]
            object: Identifier[367,370] name="log"
            property: Identifier[371,375] name="push"
          arguments: Identifier[376,379] name="one"
      body[2]: ExpressionStatement[383,401]
        expression: LogicalExpression[383,400] operator="||"
          left: Identifier[384,387] name="one"
          right: CallExpression[392,400]
            callee: Identifier[392,395] name="hit"
            arguments: Identifier[396,399] name="one"
      body[3]: ReturnStatement[403,414]
        argument: Identifier[410,413] name="one"
  body[5]: ExpressionStatement[417,553]
    expression: CallExpression[417,552]
      callee: MemberExpression[417,428]
        object: ArrayExpression[417,420]
          elements: Literal[418,419] value=1 raw="1"
        property: Identifier[421,428] name="forEach"
      arguments: FunctionExpression[429,551]
        params: Identifier[439,444] name="value"
        body: BlockStatement[446,551]
          body[0]: ExpressionStatement[449,482]
            expression: CallExpression[449,481]
              callee: MemberExpression[449,457]
                object: Identifier[449,452] name="log"
                property: Identifier[453,457] name="push"
              arguments: CallExpression[458,480]
                callee: Identifier[458,464] name="String"
                arguments: CallExpression[465,479]
                  callee: Identifier[465,472] name="negated"
                  arguments: Identifier[473,478] name="value"
          body[1]: ExpressionStatement[484,515]
            expression: CallExpression[484,514]
              callee: MemberExpression[484,492]
                object: Identifier[484,487] name="log"
                property: Identifier[488,492] name="push"
              arguments: CallExpression[493,513]
                callee: Identifier[493,499] name="String"
                arguments: CallExpression[500,512]
                  callee: Identifier[500,505] name="plain"
                  arguments: Identifier[506,511] name="value"
          body[2]: ExpressionStatement[517,549]
            expression: CallExpression[517,548]
              callee: MemberExpression[517,525]
                object: Identifier[517,520] name="log"
                property: Identifier[521,525] name="push"
              arguments: CallExpression[526,547]
                callee: Identifier[526,532] name="String"
                arguments: CallExpression[533,546]
                  callee: Identifier[533,539] name="either"
                  arguments: Identifier[540,545] name="value"
  body[6]: ExpressionStatement[554,578]
    expression: CallExpression[554,577]
      callee: MemberExpression[554,565]
        object: Identifier[554,561] name="console"
        property: Identifier[562,565] name="log"
      arguments: CallExpression[566,576]
        callee: MemberExpression[566,574]
          object: Identifier[566,569] name="log"
          property: Identifier[570,574] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function hit(value) {
  log.push("hit" + String(value));
  return true;
}
function negated() {
  var one = 1;
  log.push(one);
  !one && hit(one);
  return one;
}
function plain() {
  var none = 0;
  log.push(none);
  none && hit(none);
  return none;
}
function either() {
  var one = 1;
  log.push(one);
  one || hit(one);
  return one;
}
[1].forEach(function (value) {
  log.push(String(negated(value)));
  log.push(String(plain(value)));
  log.push(String(either(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function hit(value){log.push("hit"+String(value));return true}function negated(){var one=1;log.push(one);!one&&hit(one);return one}function plain(){var none=0;log.push(none);none&&hit(none);return none}function either(){var one=1;log.push(one);one||hit(one);return one}[1].forEach(function(value){log.push(String(negated(value)));log.push(String(plain(value)));log.push(String(either(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function hit(n){log.push("hit"+String(n));return!0}function negated(){var n=1;return log.push(n),n,n}function plain(){var n=0;return log.push(n),n}function either(){var n=1;return log.push(n),n,n}[1].forEach(function(n){log.push(String(negated())),log.push(String(plain())),log.push(String(either()))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var n=[];[1].forEach(function(e){n.push(String(function(){var e=1;return n.push(e),e,e}())),n.push(String(function(){var e=0;return n.push(e),e}())),n.push(String(function(){var e=1;return n.push(e),e,e}()))}),console.log(n.join());
```

## prints {"mode":"copy"}: code

```
// Known to decide when read, the left side still prints alone after.
var log = [];
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function negated() {
	var one = 1;
	log.push(one);
	!(one) && hit(one);
	return one;
}
function plain() {
	var none = 0;
	log.push(none);
	(none) && hit(none);
	return none;
}
function either() {
	var one = 1;
	log.push(one);
	(one) || hit(one);
	return one;
}
[1].forEach(function (value) {
	log.push(String(negated(value)));
	log.push(String(plain(value)));
	log.push(String(either(value)));
});
console.log(log.join());

```
