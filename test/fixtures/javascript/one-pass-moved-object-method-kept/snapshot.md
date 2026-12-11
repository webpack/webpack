## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,124|81,124|79,81]// function[125,133] name[134,142] ([142,143] )[143,144] {[145,146] name[148,151] name[152,155] =[156,157] string[158,161|159,160]="p" ;[161,162] name[164,167] ;[167,168] var[170,173] name[174,175] =[176,177] {[178,179] name[180,181] :[181,182] function[183,191] ([192,193] )[193,194] {[195,196] return[197,203] num[204,205] ;[205,206] }[207,208] }[209,210] ;[210,211] return[213,219] name[220,221] [[221,222] name[222,225] ][225,226] ([226,227] )[227,228] ;[228,229] }[230,231] name[232,239] .[239,240] name[240,243] ([243,244] name[244,252] ([252,253] )[253,254] )[254,255] ;[255,256] function[257,265] name[266,275] ([275,276] )[276,277] {[278,279] var[281,284] name[285,286] =[287,288] {[289,290] name[291,296] :[296,297] comment[298,321|300,319|298,300]/* num[322,323] ,[323,324] name[325,326] :[326,327] function[328,336] ([337,338] )[338,339] {[340,341] return[342,348] num[349,350] ;[350,351] }[352,353] }[354,355] ;[355,356] return[358,364] name[365,366] .[366,367] name[367,368] ([368,369] )[369,370] ;[370,371] }[372,373] name[374,381] .[381,382] name[382,385] ([385,386] name[386,395] ([395,396] )[396,397] )[397,398] ;[398,399] function[400,408] name[409,420] ([420,421] )[421,422] {[423,424] name[426,429] name[430,433] =[434,435] string[436,439|437,438]="p" ;[439,440] name[442,445] ;[445,446] var[448,451] name[452,453] =[454,455] {[456,457] [[458,459] name[459,462] ][462,463] :[463,464] function[465,473] ([474,475] )[475,476] {[477,478] return[479,485] num[486,487] ;[487,488] }[489,490] }[491,492] ;[492,493] return[495,501] name[502,503] .[503,504] name[504,505] ([505,506] )[506,507] ;[507,508] }[509,510] name[511,518] .[518,519] name[519,522] ([522,523] name[523,534] ([534,535] )[535,536] )[536,537] ;[537,538] end=539
```

## parses: tree

```
Program[0,539] sourceType="module"
  body[0]: FunctionDeclaration[125,231]
    id: Identifier[134,142] name="computed"
    body: BlockStatement[145,231]
      body[0]: VariableDeclaration[148,162] kind="let"
        declarations: VariableDeclarator[152,161]
          id: Identifier[152,155] name="key"
          init: Literal[158,161] value="p" raw="\"p\""
      body[1]: ExpressionStatement[164,168]
        expression: Identifier[164,167] name="key"
      body[2]: VariableDeclaration[170,211] kind="var"
        declarations: VariableDeclarator[174,210]
          id: Identifier[174,175] name="o"
          init: ObjectExpression[178,210]
            properties: Property[180,208] kind="init"
              key: Identifier[180,181] name="p"
              value: FunctionExpression[183,208]
                body: BlockStatement[195,208]
                  body: ReturnStatement[197,206]
                    argument: Literal[204,205] value=1 raw="1"
      body[3]: ReturnStatement[213,229]
        argument: CallExpression[220,228]
          callee: MemberExpression[220,226] computed
            object: Identifier[220,221] name="o"
            property: Identifier[222,225] name="key"
  body[1]: ExpressionStatement[232,256]
    expression: CallExpression[232,255]
      callee: MemberExpression[232,243]
        object: Identifier[232,239] name="console"
        property: Identifier[240,243] name="log"
      arguments: CallExpression[244,254]
        callee: Identifier[244,252] name="computed"
  body[2]: FunctionDeclaration[257,373]
    id: Identifier[266,275] name="commented"
    body: BlockStatement[278,373]
      body[0]: VariableDeclaration[281,356] kind="var"
        declarations: VariableDeclarator[285,355]
          id: Identifier[285,286] name="o"
          init: ObjectExpression[289,355]
            properties[0]: Property[291,323] kind="init"
              key: Identifier[291,296] name="other"
              value: Literal[322,323] value=0 raw="0"
            properties[1]: Property[325,353] kind="init"
              key: Identifier[325,326] name="p"
              value: FunctionExpression[328,353]
                body: BlockStatement[340,353]
                  body: ReturnStatement[342,351]
                    argument: Literal[349,350] value=2 raw="2"
      body[1]: ReturnStatement[358,371]
        argument: CallExpression[365,370]
          callee: MemberExpression[365,368]
            object: Identifier[365,366] name="o"
            property: Identifier[367,368] name="p"
  body[3]: ExpressionStatement[374,399]
    expression: CallExpression[374,398]
      callee: MemberExpression[374,385]
        object: Identifier[374,381] name="console"
        property: Identifier[382,385] name="log"
      arguments: CallExpression[386,397]
        callee: Identifier[386,395] name="commented"
  body[4]: FunctionDeclaration[400,510]
    id: Identifier[409,420] name="computedKey"
    body: BlockStatement[423,510]
      body[0]: VariableDeclaration[426,440] kind="let"
        declarations: VariableDeclarator[430,439]
          id: Identifier[430,433] name="key"
          init: Literal[436,439] value="p" raw="\"p\""
      body[1]: ExpressionStatement[442,446]
        expression: Identifier[442,445] name="key"
      body[2]: VariableDeclaration[448,493] kind="var"
        declarations: VariableDeclarator[452,492]
          id: Identifier[452,453] name="o"
          init: ObjectExpression[456,492]
            properties: Property[458,490] computed kind="init"
              key: Identifier[459,462] name="key"
              value: FunctionExpression[465,490]
                body: BlockStatement[477,490]
                  body: ReturnStatement[479,488]
                    argument: Literal[486,487] value=3 raw="3"
      body[3]: ReturnStatement[495,508]
        argument: CallExpression[502,507]
          callee: MemberExpression[502,505]
            object: Identifier[502,503] name="o"
            property: Identifier[504,505] name="p"
  body[5]: ExpressionStatement[511,538]
    expression: CallExpression[511,537]
      callee: MemberExpression[511,522]
        object: Identifier[511,518] name="console"
        property: Identifier[519,522] name="log"
      arguments: CallExpression[523,536]
        callee: Identifier[523,534] name="computedKey"
```

## prints {"mode":"beautify"}: code

```
function computed() {
  let key = "p";
  key;
  var o =
    {
      p: function() {
        return 1;
      }
    };
  return o[key]();
}
console.log(computed());
function commented() {
  var o =
    {
      other: 0,
      p: function() {
        return 2;
      }
    };
  return o.p();
}
console.log(commented());
function computedKey() {
  let key = "p";
  key;
  var o =
    {
      [key]: function() {
        return 3;
      }
    };
  return o.p();
}
console.log(computedKey());
```

## prints {"mode":"minify"}: code

```
function computed(){let key="p";key;var o={p:function(){return 1}};return o[key]()}console.log(computed());function commented(){var o={other:0,p:function(){return 2}};return o.p()}console.log(commented());function computedKey(){let key="p";key;var o={[key]:function(){return 3}};return o.p()}console.log(computedKey());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
function computed(){let key="p";key;return{p:function(){return 1}}[key]()}console.log(computed());function commented(){return{other:/*! @license example */0,p:function(){return 2}}.p()}console.log(commented());function computedKey(){let key="p";key;return{[key]:function(){return 3}}.p()}console.log(computedKey());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function computed(){let key="p";return{p:function(){return 1}}[key]()}console.log(computed());function commented(){return{other:/*! @license example */0,p:function(){return 2}}.p()}console.log(commented());function computedKey(){let key="p";return{[key]:function(){return 3}}.p()}console.log(computedKey());
```

## prints {"mode":"copy"}: code

```
// A moved literal keeps its call where printing could not read the key again,
// or where the literal holds a comment kept.
function computed() {
	let key = "p";
	key;
	var o = { p: function () { return 1; } };
	return o[key]();
}
console.log(computed());
function commented() {
	var o = { other: /*! @license example */ 0, p: function () { return 2; } };
	return o.p();
}
console.log(commented());
function computedKey() {
	let key = "p";
	key;
	var o = { [key]: function () { return 3; } };
	return o.p();
}
console.log(computedKey());

```
