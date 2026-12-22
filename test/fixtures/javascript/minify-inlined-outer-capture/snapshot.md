## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,19] ,[19,20] name[21,26] ,[26,27] name[28,32] )[32,33] {[34,35] var[37,40] name[41,45] =[46,47] name[48,54] .[54,55] name[55,61] ([61,62] {[62,63] }[63,64] ,[64,65] name[66,70] )[70,71] ;[71,72] var[74,77] name[78,86] =[87,88] name[89,93] [[93,94] name[94,99] ][99,100] ;[100,101] if[103,105] ([106,107] name[107,115] )[115,116] {[117,118] name[121,127] .[127,128] name[128,134] ([134,135] name[135,143] ,[143,144] name[145,149] )[149,150] ;[150,151] }[153,154] else[155,159] {[160,161] name[164,168] [[168,169] name[169,174] ][174,175] =[176,177] name[178,182] ;[182,183] }[185,186] }[187,188] name[190,200] .[200,201] name[201,207] =[208,209] function[210,218] ([219,220] name[220,226] ,[226,227] name[228,234] ,[234,235] name[236,241] )[241,242] {[243,244] var[246,249] name[250,254] =[255,256] name[257,263] ?[264,265] [[266,267] ][267,268] :[269,270] name[271,277] .[277,278] name[278,282] ;[282,283] name[285,290] .[290,291] name[291,298] ([298,299] function[299,307] ([308,309] name[309,313] ,[313,314] name[315,320] )[320,321] {[322,323] name[326,331] ([331,332] name[332,336] ,[336,337] name[338,343] ,[343,344] name[345,349] )[349,350] ;[350,351] }[353,354] )[354,355] ;[355,356] return[358,364] name[365,369] ;[369,370] }[371,372] ;[372,373] name[375,382] .[382,383] name[383,386] ([386,387] name[387,391] .[391,392] name[392,401] ([401,402] name[402,412] .[412,413] name[413,419] ([419,420] true[420,424] ,[424,425] {[426,427] }[427,428] ,[428,429] [[430,431] {[431,432] name[433,434] :[434,435] num[436,437] }[438,439] ][439,440] )[440,441] )[441,442] )[442,443] ;[443,444] end=445
```

## parses: tree

```
Program[0,445] sourceType="module"
  body[0]: FunctionDeclaration[0,188]
    id: Identifier[9,14] name="merge"
    params[0]: Identifier[15,19] name="list"
    params[1]: Identifier[21,26] name="index"
    params[2]: Identifier[28,32] name="item"
    body: BlockStatement[34,188]
      body[0]: VariableDeclaration[37,72] kind="var"
        declarations: VariableDeclarator[41,71]
          id: Identifier[41,45] name="copy"
          init: CallExpression[48,71]
            callee: MemberExpression[48,61]
              object: Identifier[48,54] name="Object"
              property: Identifier[55,61] name="assign"
            arguments[0]: ObjectExpression[62,64]
            arguments[1]: Identifier[66,70] name="item"
      body[1]: VariableDeclaration[74,101] kind="var"
        declarations: VariableDeclarator[78,100]
          id: Identifier[78,86] name="existing"
          init: MemberExpression[89,100] computed
            object: Identifier[89,93] name="list"
            property: Identifier[94,99] name="index"
      body[2]: IfStatement[103,186]
        test: Identifier[107,115] name="existing"
        consequent: BlockStatement[117,154]
          body: ExpressionStatement[121,151]
            expression: CallExpression[121,150]
              callee: MemberExpression[121,134]
                object: Identifier[121,127] name="Object"
                property: Identifier[128,134] name="assign"
              arguments[0]: Identifier[135,143] name="existing"
              arguments[1]: Identifier[145,149] name="copy"
        alternate: BlockStatement[160,186]
          body: ExpressionStatement[164,183]
            expression: AssignmentExpression[164,182] operator="="
              left: MemberExpression[164,175] computed
                object: Identifier[164,168] name="list"
                property: Identifier[169,174] name="index"
              right: Identifier[178,182] name="copy"
  body[1]: ExpressionStatement[190,373]
    expression: AssignmentExpression[190,372] operator="="
      left: MemberExpression[190,207]
        object: Identifier[190,200] name="globalThis"
        property: Identifier[201,207] name="update"
      right: FunctionExpression[210,372]
        params[0]: Identifier[220,226] name="isInit"
        params[1]: Identifier[228,234] name="option"
        params[2]: Identifier[236,241] name="items"
        body: BlockStatement[243,372]
          body[0]: VariableDeclaration[246,283] kind="var"
            declarations: VariableDeclarator[250,282]
              id: Identifier[250,254] name="list"
              init: ConditionalExpression[257,282]
                test: Identifier[257,263] name="isInit"
                consequent: ArrayExpression[266,268]
                alternate: MemberExpression[271,282]
                  object: Identifier[271,277] name="option"
                  property: Identifier[278,282] name="list"
          body[1]: ExpressionStatement[285,356]
            expression: CallExpression[285,355]
              callee: MemberExpression[285,298]
                object: Identifier[285,290] name="items"
                property: Identifier[291,298] name="forEach"
              arguments: FunctionExpression[299,354]
                params[0]: Identifier[309,313] name="item"
                params[1]: Identifier[315,320] name="index"
                body: BlockStatement[322,354]
                  body: ExpressionStatement[326,351]
                    expression: CallExpression[326,350]
                      callee: Identifier[326,331] name="merge"
                      arguments[0]: Identifier[332,336] name="list"
                      arguments[1]: Identifier[338,343] name="index"
                      arguments[2]: Identifier[345,349] name="item"
          body[2]: ReturnStatement[358,370]
            argument: Identifier[365,369] name="list"
  body[2]: ExpressionStatement[375,444]
    expression: CallExpression[375,443]
      callee: MemberExpression[375,386]
        object: Identifier[375,382] name="console"
        property: Identifier[383,386] name="log"
      arguments: CallExpression[387,442]
        callee: MemberExpression[387,401]
          object: Identifier[387,391] name="JSON"
          property: Identifier[392,401] name="stringify"
        arguments: CallExpression[402,441]
          callee: MemberExpression[402,419]
            object: Identifier[402,412] name="globalThis"
            property: Identifier[413,419] name="update"
          arguments[0]: Literal[420,424] value=true raw="true"
          arguments[1]: ObjectExpression[426,428]
          arguments[2]: ArrayExpression[430,440]
            elements: ObjectExpression[431,439]
              properties: Property[433,437] kind="init"
                key: Identifier[433,434] name="a"
                value: Literal[436,437] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function merge(list, index, item) {
  var copy = Object.assign({}, item);
  var existing = list[index];
  if (existing) {
    Object.assign(existing, copy);
  } else {
    list[index] = copy;
  }
}

globalThis.update = function (isInit, option, items) {
  var list = isInit ? [] : option.list;
  items.forEach(function (item, index) {
    merge(list, index, item);
  });
  return list;
};

console.log(JSON.stringify(globalThis.update(true, {}, [{ a: 1 }])));
```

## prints {"mode":"minify"}: code

```
function merge(list,index,item){var copy=Object.assign({},item);var existing=list[index];if(existing){Object.assign(existing,copy)}else{list[index]=copy}}globalThis.update=function(isInit,option,items){var list=isInit?[]:option.list;items.forEach(function(item,index){merge(list,index,item)});return list};console.log(JSON.stringify(globalThis.update(true,{},[{a:1}])));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{}}: code

```
globalThis.update=function(i,t,e){var n=i?[]:t.list;return e.forEach(function(i,t){!function(i,t,e){var n=Object.assign({},e),s=i[t];s?Object.assign(s,n):i[t]=n}(n,t,i)}),n},console.log(JSON.stringify(globalThis.update(!0,{},[{a:1}])));
```

## prints {"mode":"copy"}: code

```
function merge(list, index, item) {
	var copy = Object.assign({}, item);
	var existing = list[index];
	if (existing) {
		Object.assign(existing, copy);
	} else {
		list[index] = copy;
	}
}

globalThis.update = function (isInit, option, items) {
	var list = isInit ? [] : option.list;
	items.forEach(function (item, index) {
		merge(list, index, item);
	});
	return list;
};

console.log(JSON.stringify(globalThis.update(true, {}, [{ a: 1 }])));

```
