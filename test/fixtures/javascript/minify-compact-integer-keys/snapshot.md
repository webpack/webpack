## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] return[28,34] [[35,36] name[39,45] [[45,46] string[46,58|47,57]="2147483647" ][58,59] ,[59,60] name[63,69] [[69,70] string[70,83|71,82]="-2147483648" ][83,84] ,[84,85] name[88,94] [[94,95] string[95,104|96,103]="1000000" ][104,105] ,[105,106] name[109,115] [[115,116] string[116,134|117,133]="9007199254740993" ][134,135] ,[135,136] name[139,145] [[145,146] string[146,150|147,149]="01" ][150,151] ,[151,152] name[155,161] [[161,162] string[162,166|163,165]="-0" ][166,167] ,[167,168] name[171,177] [[177,178] string[178,190|179,189]="0x7fffffff" ][190,191] ,[191,192] name[195,201] [[201,202] num[202,219]=9007199254740993n ][219,220] ][222,223] ;[223,224] }[225,226] this[227,231] .[231,232] name[232,239] =[240,241] name[242,249] ;[249,250] const[251,256] name[257,263] =[264,265] {[266,267] string[269,281|270,280]="2147483647" :[281,282] string[283,293|284,292]="positive" ,[293,294] string[296,309|297,308]="-2147483648" :[309,310] string[311,321|312,320]="negative" ,[321,322] string[324,333|325,332]="1000000" :[333,334] string[335,344|336,343]="million" ,[344,345] string[347,365|348,364]="9007199254740993" :[365,366] string[367,376|368,375]="precise" ,[376,377] string[379,383|380,382]="01" :[383,384] string[385,394|386,393]="leading" ,[394,395] string[397,401|398,400]="-0" :[401,402] string[403,415|404,414]="minus zero" ,[415,416] string[418,430|419,429]="0x7fffffff" :[430,431] string[432,444|433,443]="hex string" }[445,446] ;[446,447] name[448,455] .[455,456] name[456,459] ([459,460] num[460,471]=3735928559 ,[471,472] name[473,480] ([480,481] name[481,487] )[487,488] .[488,489] name[489,493] ([493,494] string[494,497|495,496]="," )[497,498] )[498,499] ;[499,500] end=501
```

## parses: tree

```
Program[0,501] sourceType="module"
  body[0]: FunctionDeclaration[0,226]
    id: Identifier[9,16] name="readKey"
    params: Identifier[17,23] name="target"
    body: BlockStatement[25,226]
      body: ReturnStatement[28,224]
        argument: ArrayExpression[35,223]
          elements[0]: MemberExpression[39,59] computed
            object: Identifier[39,45] name="target"
            property: Literal[46,58] value="2147483647" raw="\"2147483647\""
          elements[1]: MemberExpression[63,84] computed
            object: Identifier[63,69] name="target"
            property: Literal[70,83] value="-2147483648" raw="\"-2147483648\""
          elements[2]: MemberExpression[88,105] computed
            object: Identifier[88,94] name="target"
            property: Literal[95,104] value="1000000" raw="\"1000000\""
          elements[3]: MemberExpression[109,135] computed
            object: Identifier[109,115] name="target"
            property: Literal[116,134] value="9007199254740993" raw="\"9007199254740993\""
          elements[4]: MemberExpression[139,151] computed
            object: Identifier[139,145] name="target"
            property: Literal[146,150] value="01" raw="\"01\""
          elements[5]: MemberExpression[155,167] computed
            object: Identifier[155,161] name="target"
            property: Literal[162,166] value="-0" raw="\"-0\""
          elements[6]: MemberExpression[171,191] computed
            object: Identifier[171,177] name="target"
            property: Literal[178,190] value="0x7fffffff" raw="\"0x7fffffff\""
          elements[7]: MemberExpression[195,220] computed
            object: Identifier[195,201] name="target"
            property: Literal[202,219] value=9007199254740993n raw="9007199254740993n"
  body[1]: ExpressionStatement[227,250]
    expression: AssignmentExpression[227,249] operator="="
      left: MemberExpression[227,239]
        object: ThisExpression[227,231]
        property: Identifier[232,239] name="readKey"
      right: Identifier[242,249] name="readKey"
  body[2]: VariableDeclaration[251,447] kind="const"
    declarations: VariableDeclarator[257,446]
      id: Identifier[257,263] name="target"
      init: ObjectExpression[266,446]
        properties[0]: Property[269,293] kind="init"
          key: Literal[269,281] value="2147483647" raw="\"2147483647\""
          value: Literal[283,293] value="positive" raw="\"positive\""
        properties[1]: Property[296,321] kind="init"
          key: Literal[296,309] value="-2147483648" raw="\"-2147483648\""
          value: Literal[311,321] value="negative" raw="\"negative\""
        properties[2]: Property[324,344] kind="init"
          key: Literal[324,333] value="1000000" raw="\"1000000\""
          value: Literal[335,344] value="million" raw="\"million\""
        properties[3]: Property[347,376] kind="init"
          key: Literal[347,365] value="9007199254740993" raw="\"9007199254740993\""
          value: Literal[367,376] value="precise" raw="\"precise\""
        properties[4]: Property[379,394] kind="init"
          key: Literal[379,383] value="01" raw="\"01\""
          value: Literal[385,394] value="leading" raw="\"leading\""
        properties[5]: Property[397,415] kind="init"
          key: Literal[397,401] value="-0" raw="\"-0\""
          value: Literal[403,415] value="minus zero" raw="\"minus zero\""
        properties[6]: Property[418,444] kind="init"
          key: Literal[418,430] value="0x7fffffff" raw="\"0x7fffffff\""
          value: Literal[432,444] value="hex string" raw="\"hex string\""
  body[3]: ExpressionStatement[448,500]
    expression: CallExpression[448,499]
      callee: MemberExpression[448,459]
        object: Identifier[448,455] name="console"
        property: Identifier[456,459] name="log"
      arguments[0]: Literal[460,471] value=3735928559 raw="0xDEAD_BEEF"
      arguments[1]: CallExpression[473,498]
        callee: MemberExpression[473,493]
          object: CallExpression[473,488]
            callee: Identifier[473,480] name="readKey"
            arguments: Identifier[481,487] name="target"
          property: Identifier[489,493] name="join"
        arguments: Literal[494,497] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
function readKey(target) {
  return [
    target["2147483647"],
    target["-2147483648"],
    target["1000000"],
    target["9007199254740993"],
    target["01"],
    target["-0"],
    target["0x7fffffff"],
    target[9007199254740993n]
  ];
}
this.readKey = readKey;
const target =
  {
    2147483647: "positive",
    "-2147483648": "negative",
    1e6: "million",
    "9007199254740993": "precise",
    "01": "leading",
    "-0": "minus zero",
    "0x7fffffff": "hex string"
  };
console.log(0xdeadbeef, readKey(target).join(","));
```

## prints {"mode":"minify"}: code

```
function readKey(target){return[target["2147483647"],target["-2147483648"],target["1000000"],target["9007199254740993"],target["01"],target["-0"],target["0x7fffffff"],target[9007199254740993n]]}this.readKey=readKey;const target={2147483647:"positive","-2147483648":"negative",1e6:"million","9007199254740993":"precise","01":"leading","-0":"minus zero","0x7fffffff":"hex string"};console.log(0xdeadbeef,readKey(target).join(","));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function readKey(target){return[target[0x7fffffff],target[-0x80000000],target[1e6],target[`9007199254740993`],target[`01`],target[`-0`],target[`0x7fffffff`],target[9007199254740993n]]}this.readKey=readKey;const target={2147483647:`positive`,"-2147483648":`negative`,1e6:`million`,"9007199254740993":`precise`,"01":`leading`,"-0":`minus zero`,"0x7fffffff":`hex string`};console.log(0xdeadbeef,readKey(target).join(`,`));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function readKey(f){return[f[0x7fffffff],f[-0x80000000],f[1e6],f[`9007199254740993`],f[`01`],f[`-0`],f[`0x7fffffff`],f[9007199254740993n]]}this.readKey=readKey;const target={2147483647:`positive`,"-2147483648":`negative`,1e6:`million`,"9007199254740993":`precise`,"01":`leading`,"-0":`minus zero`,"0x7fffffff":`hex string`};console.log(0xdeadbeef,readKey(target).join(`,`));
```

## prints {"mode":"copy"}: code

```
function readKey(target) {
	return [
		target["2147483647"],
		target["-2147483648"],
		target["1000000"],
		target["9007199254740993"],
		target["01"],
		target["-0"],
		target["0x7fffffff"],
		target[9007199254740993n]
	];
}
this.readKey = readKey;
const target = {
	"2147483647": "positive",
	"-2147483648": "negative",
	"1000000": "million",
	"9007199254740993": "precise",
	"01": "leading",
	"-0": "minus zero",
	"0x7fffffff": "hex string"
};
console.log(0xDEAD_BEEF, readKey(target).join(","));

```
