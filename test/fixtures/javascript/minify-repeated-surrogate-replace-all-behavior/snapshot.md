## tokenizes: tokens

```
if[0,2] ([3,4] typeof[4,10] name[11,17] .[17,18] name[18,27] .[27,28] name[28,38] ==/!=/===/!==[39,42] string[43,53|44,52]="function" )[53,54] {[55,56] name[58,65] .[65,66] name[66,69] ([69,70] name[70,74] .[74,75] name[75,84] ([84,85] string[85,91|86,90]="😀😀" .[91,92] name[92,102] ([102,103] string[103,105|104,104]="" ,[105,106] string[107,110|108,109]="-" )[110,111] )[111,112] )[112,113] ;[113,114] name[116,123] .[123,124] name[124,127] ([127,128] name[128,132] .[132,133] name[133,142] ([142,143] string[143,147|144,146]="😀" .[147,148] name[148,158] ([158,159] string[159,161|160,160]="" ,[161,162] string[163,166|164,165]="-" )[166,167] )[167,168] )[168,169] ;[169,170] name[172,179] .[179,180] name[180,183] ([183,184] name[184,188] .[188,189] name[189,198] ([198,199] string[199,205|200,204]="😀😀" .[205,206] name[206,216] ([216,217] string[217,221|218,220]="😀" ,[221,222] string[223,226|224,225]="-" )[226,227] )[227,228] )[228,229] ;[229,230] name[232,239] .[239,240] name[240,243] ([243,244] name[244,248] .[248,249] name[249,258] ([258,259] string[259,265|260,264]="😀😀" .[265,266] name[266,276] ([276,277] string[277,279|278,278]="" ,[279,280] string[281,285|282,284]="$&" )[285,286] )[286,287] )[287,288] ;[288,289] }[290,291] end=292
```

## parses: tree

```
Program[0,292] sourceType="module"
  body: IfStatement[0,291]
    test: BinaryExpression[4,53] operator="==="
      left: UnaryExpression[4,38] prefix operator="typeof"
        argument: MemberExpression[11,38]
          object: MemberExpression[11,27]
            object: Identifier[11,17] name="String"
            property: Identifier[18,27] name="prototype"
          property: Identifier[28,38] name="replaceAll"
      right: Literal[43,53] value="function" raw="\"function\""
    consequent: BlockStatement[55,291]
      body[0]: ExpressionStatement[58,114]
        expression: CallExpression[58,113]
          callee: MemberExpression[58,69]
            object: Identifier[58,65] name="console"
            property: Identifier[66,69] name="log"
          arguments: CallExpression[70,112]
            callee: MemberExpression[70,84]
              object: Identifier[70,74] name="JSON"
              property: Identifier[75,84] name="stringify"
            arguments: CallExpression[85,111]
              callee: MemberExpression[85,102]
                object: Literal[85,91] value="😀😀" raw="\"😀😀\""
                property: Identifier[92,102] name="replaceAll"
              arguments[0]: Literal[103,105] raw="\"\""
              arguments[1]: Literal[107,110] value="-" raw="\"-\""
      body[1]: ExpressionStatement[116,170]
        expression: CallExpression[116,169]
          callee: MemberExpression[116,127]
            object: Identifier[116,123] name="console"
            property: Identifier[124,127] name="log"
          arguments: CallExpression[128,168]
            callee: MemberExpression[128,142]
              object: Identifier[128,132] name="JSON"
              property: Identifier[133,142] name="stringify"
            arguments: CallExpression[143,167]
              callee: MemberExpression[143,158]
                object: Literal[143,147] value="😀" raw="\"😀\""
                property: Identifier[148,158] name="replaceAll"
              arguments[0]: Literal[159,161] raw="\"\""
              arguments[1]: Literal[163,166] value="-" raw="\"-\""
      body[2]: ExpressionStatement[172,230]
        expression: CallExpression[172,229]
          callee: MemberExpression[172,183]
            object: Identifier[172,179] name="console"
            property: Identifier[180,183] name="log"
          arguments: CallExpression[184,228]
            callee: MemberExpression[184,198]
              object: Identifier[184,188] name="JSON"
              property: Identifier[189,198] name="stringify"
            arguments: CallExpression[199,227]
              callee: MemberExpression[199,216]
                object: Literal[199,205] value="😀😀" raw="\"😀😀\""
                property: Identifier[206,216] name="replaceAll"
              arguments[0]: Literal[217,221] value="😀" raw="\"😀\""
              arguments[1]: Literal[223,226] value="-" raw="\"-\""
      body[3]: ExpressionStatement[232,289]
        expression: CallExpression[232,288]
          callee: MemberExpression[232,243]
            object: Identifier[232,239] name="console"
            property: Identifier[240,243] name="log"
          arguments: CallExpression[244,287]
            callee: MemberExpression[244,258]
              object: Identifier[244,248] name="JSON"
              property: Identifier[249,258] name="stringify"
            arguments: CallExpression[259,286]
              callee: MemberExpression[259,276]
                object: Literal[259,265] value="😀😀" raw="\"😀😀\""
                property: Identifier[266,276] name="replaceAll"
              arguments[0]: Literal[277,279] raw="\"\""
              arguments[1]: Literal[281,285] value="$&" raw="\"$&\""
```

## prints {"mode":"beautify"}: code

```
if (typeof String.prototype.replaceAll === "function") {
  console.log(JSON.stringify("😀😀".replaceAll("", "-")));
  console.log(JSON.stringify("😀".replaceAll("", "-")));
  console.log(JSON.stringify("😀😀".replaceAll("😀", "-")));
  console.log(JSON.stringify("😀😀".replaceAll("", "$&")));
}
```

## prints {"mode":"minify"}: code

```
if(typeof String.prototype.replaceAll==="function"){console.log(JSON.stringify("😀😀".replaceAll("","-")));console.log(JSON.stringify("😀".replaceAll("","-")));console.log(JSON.stringify("😀😀".replaceAll("😀","-")));console.log(JSON.stringify("😀😀".replaceAll("","$&")))}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020}: code

```
if(`function`==typeof String.prototype.replaceAll)console.log(JSON.stringify(`-\ud83d-\ude00-\ud83d-\ude00-`)),console.log(JSON.stringify(`-\ud83d-\ude00-`)),console.log(JSON.stringify(`--`)),console.log(JSON.stringify(`😀😀`));
```

## prints {"mode":"copy"}: code

```
if (typeof String.prototype.replaceAll === "function") {
	console.log(JSON.stringify("😀😀".replaceAll("", "-")));
	console.log(JSON.stringify("😀".replaceAll("", "-")));
	console.log(JSON.stringify("😀😀".replaceAll("😀", "-")));
	console.log(JSON.stringify("😀😀".replaceAll("", "$&")));
}

```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":true}: code

```
if(`function`==typeof String.prototype.replaceAll)console.log(JSON.stringify(`-\ud83d-\ude00-\ud83d-\ude00-`)),console.log(JSON.stringify(`-\ud83d-\ude00-`)),console.log(JSON.stringify(`--`)),console.log(JSON.stringify(`😀😀`));
```
