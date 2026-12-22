## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,19] ,[19,20] name[21,26] ,[26,27] name[28,32] )[32,33] {[34,35] var[37,40] name[41,45] =[46,47] name[48,54] .[54,55] name[55,61] ([61,62] {[62,63] }[63,64] ,[64,65] name[66,70] )[70,71] ;[71,72] var[74,77] name[78,86] =[87,88] name[89,93] [[93,94] name[94,99] ][99,100] ;[100,101] if[103,105] ([106,107] name[107,115] )[115,116] {[117,118] name[121,127] .[127,128] name[128,134] ([134,135] name[135,143] ,[143,144] name[145,149] )[149,150] ;[150,151] }[153,154] else[155,159] {[160,161] name[164,168] [[168,169] name[169,174] ][174,175] =[176,177] name[178,182] ;[182,183] }[185,186] }[187,188] name[190,200] .[200,201] name[201,207] =[208,209] function[210,218] ([219,220] name[220,226] ,[226,227] name[228,234] ,[234,235] name[236,241] )[241,242] {[243,244] var[246,249] name[250,254] =[255,256] name[257,263] ?[264,265] [[266,267] ][267,268] :[269,270] name[271,277] .[277,278] name[278,282] ;[282,283] name[285,290] .[290,291] name[291,298] ([298,299] function[299,307] ([308,309] name[309,313] ,[313,314] name[315,320] )[320,321] {[322,323] if[326,328] ([329,330] !/~[330,331] name[331,335] )[335,336] return[337,343] ;[343,344] name[347,352] ([352,353] name[353,357] ,[357,358] name[359,364] ,[364,365] name[366,370] )[370,371] ;[371,372] }[374,375] )[375,376] ;[376,377] return[379,385] name[386,390] ;[390,391] }[392,393] ;[393,394] name[396,403] .[403,404] name[404,407] ([407,408] name[408,412] .[412,413] name[413,422] ([422,423] name[423,433] .[433,434] name[434,440] ([440,441] true[441,445] ,[445,446] {[447,448] }[448,449] ,[449,450] [[451,452] {[452,453] name[454,455] :[455,456] num[457,458] }[459,460] ][460,461] )[461,462] )[462,463] )[463,464] ;[464,465] end=466
```

## parses: tree

```
Program[0,466] sourceType="module"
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
  body[1]: ExpressionStatement[190,394]
    expression: AssignmentExpression[190,393] operator="="
      left: MemberExpression[190,207]
        object: Identifier[190,200] name="globalThis"
        property: Identifier[201,207] name="update"
      right: FunctionExpression[210,393]
        params[0]: Identifier[220,226] name="isInit"
        params[1]: Identifier[228,234] name="option"
        params[2]: Identifier[236,241] name="items"
        body: BlockStatement[243,393]
          body[0]: VariableDeclaration[246,283] kind="var"
            declarations: VariableDeclarator[250,282]
              id: Identifier[250,254] name="list"
              init: ConditionalExpression[257,282]
                test: Identifier[257,263] name="isInit"
                consequent: ArrayExpression[266,268]
                alternate: MemberExpression[271,282]
                  object: Identifier[271,277] name="option"
                  property: Identifier[278,282] name="list"
          body[1]: ExpressionStatement[285,377]
            expression: CallExpression[285,376]
              callee: MemberExpression[285,298]
                object: Identifier[285,290] name="items"
                property: Identifier[291,298] name="forEach"
              arguments: FunctionExpression[299,375]
                params[0]: Identifier[309,313] name="item"
                params[1]: Identifier[315,320] name="index"
                body: BlockStatement[322,375]
                  body[0]: IfStatement[326,344]
                    test: UnaryExpression[330,335] prefix operator="!"
                      argument: Identifier[331,335] name="item"
                    consequent: ReturnStatement[337,344]
                  body[1]: ExpressionStatement[347,372]
                    expression: CallExpression[347,371]
                      callee: Identifier[347,352] name="merge"
                      arguments[0]: Identifier[353,357] name="list"
                      arguments[1]: Identifier[359,364] name="index"
                      arguments[2]: Identifier[366,370] name="item"
          body[2]: ReturnStatement[379,391]
            argument: Identifier[386,390] name="list"
  body[2]: ExpressionStatement[396,465]
    expression: CallExpression[396,464]
      callee: MemberExpression[396,407]
        object: Identifier[396,403] name="console"
        property: Identifier[404,407] name="log"
      arguments: CallExpression[408,463]
        callee: MemberExpression[408,422]
          object: Identifier[408,412] name="JSON"
          property: Identifier[413,422] name="stringify"
        arguments: CallExpression[423,462]
          callee: MemberExpression[423,440]
            object: Identifier[423,433] name="globalThis"
            property: Identifier[434,440] name="update"
          arguments[0]: Literal[441,445] value=true raw="true"
          arguments[1]: ObjectExpression[447,449]
          arguments[2]: ArrayExpression[451,461]
            elements: ObjectExpression[452,460]
              properties: Property[454,458] kind="init"
                key: Identifier[454,455] name="a"
                value: Literal[457,458] value=1 raw="1"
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
    if (!item) return;
    merge(list, index, item);
  });
  return list;
};

console.log(JSON.stringify(globalThis.update(true, {}, [{ a: 1 }])));
```

## prints {"mode":"minify"}: code

```
function merge(list,index,item){var copy=Object.assign({},item);var existing=list[index];if(existing){Object.assign(existing,copy)}else{list[index]=copy}}globalThis.update=function(isInit,option,items){var list=isInit?[]:option.list;items.forEach(function(item,index){if(!item)return;merge(list,index,item)});return list};console.log(JSON.stringify(globalThis.update(true,{},[{a:1}])));
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
globalThis.update=function(isInit,option,items){var list=isInit?[]:option.list;return items.forEach(function(item,index){if(item){var copy=Object.assign({},item),existing=list[index];existing?Object.assign(existing,copy):list[index]=copy}}),list},console.log(JSON.stringify(globalThis.update(!0,{},[{a:1}])));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"module"}: code

```
globalThis.update=function(i,t,e){var n=i?[]:t.list;return e.forEach(function(i,t){if(i){var s=Object.assign({},i),o=n[t];o?Object.assign(o,s):n[t]=s}}),n},console.log(JSON.stringify(globalThis.update(!0,{},[{a:1}])));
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
		if (!item) return;
		merge(list, index, item);
	});
	return list;
};

console.log(JSON.stringify(globalThis.update(true, {}, [{ a: 1 }])));

```
