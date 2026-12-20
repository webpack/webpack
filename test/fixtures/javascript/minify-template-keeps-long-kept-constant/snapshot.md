## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,30] =[31,32] string[33,50|34,49]="[REDACTED ****]" ;[50,51] const[53,58] name[59,61] =[62,63] string[64,68|65,67]="on" ;[68,69] function[71,79] name[80,84] ([84,85] name[85,89] ,[89,90] name[91,94] )[94,95] {[96,97] return[100,106] name[107,111] .[111,112] name[112,115] ([115,116] name[116,119] )[119,120] ?[121,122] name[123,131] :[132,133] name[134,137] ;[137,138] }[140,141] function[143,151] name[152,157] ([157,158] name[158,161] )[161,162] {[163,164] return[167,173] name[174,177] .[177,178] name[178,185] ([185,186] regexp[186,190|187,188|189,190]=/a/g ,[190,191] `[192,193] template[193,195] ${[195,197] name[197,205] }[205,206] template[206,207] `[207,208] )[208,209] +/-[210,211] name[212,215] .[215,216] name[216,223] ([223,224] regexp[224,228|225,226|227,228]=/b/g ,[228,229] `[230,231] template[231,233] ${[233,235] name[235,243] }[243,244] template[244,244] `[244,245] )[245,246] ;[246,247] }[249,250] function[252,260] name[261,265] ([265,266] name[266,271] ,[271,272] name[273,279] )[279,280] {[281,282] return[285,291] `[292,293] template[293,293] ${[293,295] name[295,300] }[300,301] template[301,301] ${[301,303] name[303,309] }[309,310] template[310,310] ${[310,312] name[312,320] }[320,321] template[321,321] ${[321,323] name[323,325] }[325,326] template[326,326] `[326,327] ;[327,328] }[330,331] function[333,341] name[342,347] ([347,348] name[348,352] )[352,353] {[354,355] return[358,364] name[365,369] ?[370,371] name[372,374] :[375,376] `[377,378] template[378,378] ${[378,380] name[380,382] }[382,383] template[383,383] `[383,384] ;[384,385] }[387,388] name[390,397] .[397,398] name[398,401] ([401,402] name[402,406] ([406,407] new[407,410] name[411,414] ([414,415] [[415,416] string[416,419|417,418]="k" ][419,420] )[420,421] ,[421,422] string[423,426|424,425]="k" )[426,427] ,[427,428] name[429,434] ([434,435] string[435,439|436,438]="ab" )[439,440] ,[440,441] name[442,446] ([446,447] num[447,448] ,[448,449] num[450,451] )[451,452] ,[452,453] name[454,459] ([459,460] num[460,461] )[461,462] )[462,463] ;[463,464] }[465,466] )[466,467] ([467,468] )[468,469] ;[469,470] end=471
```

## parses: tree

```
Program[0,471] sourceType="module"
  body: ExpressionStatement[0,470]
    expression: CallExpression[0,469]
      callee: FunctionExpression[1,466]
        body: BlockStatement[13,466]
          body[0]: VariableDeclaration[16,51] kind="const"
            declarations: VariableDeclarator[22,50]
              id: Identifier[22,30] name="REDACTED"
              init: Literal[33,50] value="[REDACTED ****]" raw="\"[REDACTED ****]\""
          body[1]: VariableDeclaration[53,69] kind="const"
            declarations: VariableDeclarator[59,68]
              id: Identifier[59,61] name="ON"
              init: Literal[64,68] value="on" raw="\"on\""
          body[2]: FunctionDeclaration[71,141]
            id: Identifier[80,84] name="hide"
            params[0]: Identifier[85,89] name="keys"
            params[1]: Identifier[91,94] name="key"
            body: BlockStatement[96,141]
              body: ReturnStatement[100,138]
                argument: ConditionalExpression[107,137]
                  test: CallExpression[107,120]
                    callee: MemberExpression[107,115]
                      object: Identifier[107,111] name="keys"
                      property: Identifier[112,115] name="has"
                    arguments: Identifier[116,119] name="key"
                  consequent: Identifier[123,131] name="REDACTED"
                  alternate: Identifier[134,137] name="key"
          body[3]: FunctionDeclaration[143,250]
            id: Identifier[152,157] name="scrub"
            params: Identifier[158,161] name="url"
            body: BlockStatement[163,250]
              body: ReturnStatement[167,247]
                argument: BinaryExpression[174,246] operator="+"
                  left: CallExpression[174,209]
                    callee: MemberExpression[174,185]
                      object: Identifier[174,177] name="url"
                      property: Identifier[178,185] name="replace"
                    arguments[0]: Literal[186,190] raw="/a/g"
                    arguments[1]: TemplateLiteral[192,208]
                      quasis[0]: TemplateElement[193,195] value={"raw":"$1","cooked":"$1"}
                      quasis[1]: TemplateElement[206,207] value={"raw":"@","cooked":"@"} tail
                      expressions: Identifier[197,205] name="REDACTED"
                  right: CallExpression[212,246]
                    callee: MemberExpression[212,223]
                      object: Identifier[212,215] name="url"
                      property: Identifier[216,223] name="replace"
                    arguments[0]: Literal[224,228] raw="/b/g"
                    arguments[1]: TemplateLiteral[230,245]
                      quasis[0]: TemplateElement[231,233] value={"raw":"$1","cooked":"$1"}
                      quasis[1]: TemplateElement[244,244] value={"raw":"","cooked":""} tail
                      expressions: Identifier[235,243] name="REDACTED"
          body[4]: FunctionDeclaration[252,331]
            id: Identifier[261,265] name="tail"
            params[0]: Identifier[266,271] name="first"
            params[1]: Identifier[273,279] name="second"
            body: BlockStatement[281,331]
              body: ReturnStatement[285,328]
                argument: TemplateLiteral[292,327]
                  quasis[0]: TemplateElement[293,293] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[301,301] value={"raw":"","cooked":""}
                  quasis[2]: TemplateElement[310,310] value={"raw":"","cooked":""}
                  quasis[3]: TemplateElement[321,321] value={"raw":"","cooked":""}
                  quasis[4]: TemplateElement[326,326] value={"raw":"","cooked":""} tail
                  expressions[0]: Identifier[295,300] name="first"
                  expressions[1]: Identifier[303,309] name="second"
                  expressions[2]: Identifier[312,320] name="REDACTED"
                  expressions[3]: Identifier[323,325] name="ON"
          body[5]: FunctionDeclaration[333,388]
            id: Identifier[342,347] name="state"
            params: Identifier[348,352] name="flag"
            body: BlockStatement[354,388]
              body: ReturnStatement[358,385]
                argument: ConditionalExpression[365,384]
                  test: Identifier[365,369] name="flag"
                  consequent: Identifier[372,374] name="ON"
                  alternate: TemplateLiteral[377,384]
                    quasis[0]: TemplateElement[378,378] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[383,383] value={"raw":"","cooked":""} tail
                    expressions: Identifier[380,382] name="ON"
          body[6]: ExpressionStatement[390,464]
            expression: CallExpression[390,463]
              callee: MemberExpression[390,401]
                object: Identifier[390,397] name="console"
                property: Identifier[398,401] name="log"
              arguments[0]: CallExpression[402,427]
                callee: Identifier[402,406] name="hide"
                arguments[0]: NewExpression[407,421]
                  callee: Identifier[411,414] name="Set"
                  arguments: ArrayExpression[415,420]
                    elements: Literal[416,419] value="k" raw="\"k\""
                arguments[1]: Literal[423,426] value="k" raw="\"k\""
              arguments[1]: CallExpression[429,440]
                callee: Identifier[429,434] name="scrub"
                arguments: Literal[435,439] value="ab" raw="\"ab\""
              arguments[2]: CallExpression[442,452]
                callee: Identifier[442,446] name="tail"
                arguments[0]: Literal[447,448] value=1 raw="1"
                arguments[1]: Literal[450,451] value=2 raw="2"
              arguments[3]: CallExpression[454,462]
                callee: Identifier[454,459] name="state"
                arguments: Literal[460,461] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const REDACTED = "[REDACTED ****]";
    const ON = "on";
    function hide(keys, key) {
      return keys.has(key) ? REDACTED : key;
    }
    function scrub(url) {
      return url.replace(/a/g, `$1${REDACTED}@`) +
        url.replace(/b/g, `$1${REDACTED}`);
    }
    function tail(first, second) {
      return `${first}${second}${REDACTED}${ON}`;
    }
    function state(flag) {
      return flag ? ON : `${ON}`;
    }
    console.log(hide(new Set(["k"]), "k"), scrub("ab"), tail(1, 2), state(0));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const REDACTED="[REDACTED ****]";const ON="on";function hide(keys,key){return keys.has(key)?REDACTED:key}function scrub(url){return url.replace(/a/g,`$1${REDACTED}@`)+url.replace(/b/g,`$1${REDACTED}`)}function tail(first,second){return`${first}${second}${REDACTED}${ON}`}function state(flag){return flag?ON:`${ON}`}console.log(hide(new Set(["k"]),"k"),scrub("ab"),tail(1,2),state(0))})();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
{let e="[REDACTED ****]";console.log(new Set(["k"]).has("k")?e:"k","ab".replace(/a/g,`$1${e}@`)+"ab".replace(/b/g,`$1${e}`),`12${e}on`,"on")}
```

## prints {"mode":"copy"}: code

```
(function () {
	const REDACTED = "[REDACTED ****]";
	const ON = "on";
	function hide(keys, key) {
		return keys.has(key) ? REDACTED : key;
	}
	function scrub(url) {
		return url.replace(/a/g, `$1${REDACTED}@`) + url.replace(/b/g, `$1${REDACTED}`);
	}
	function tail(first, second) {
		return `${first}${second}${REDACTED}${ON}`;
	}
	function state(flag) {
		return flag ? ON : `${ON}`;
	}
	console.log(hide(new Set(["k"]), "k"), scrub("ab"), tail(1, 2), state(0));
})();

```
