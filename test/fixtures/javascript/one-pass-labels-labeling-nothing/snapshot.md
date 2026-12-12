## tokenizes: tokens

```
comment[0,80|2,80|0,2]// function[81,89] name[90,96] ([96,97] name[97,101] )[101,102] {[103,104] name[106,111] :[111,112] name[113,118] :[118,119] break[120,125] name[126,131] ;[131,132] name[134,139] :[139,140] {[141,142] name[145,151] :[151,152] {[153,154] name[158,162] .[162,163] name[163,167] ([167,168] string[168,175|169,174]="block" )[175,176] ;[176,177] break[181,186] name[187,192] ;[192,193] }[196,197] }[199,200] return[202,208] name[209,213] ;[213,214] }[215,216] comment[217,270|219,270|217,219]// function[271,279] name[280,284] ([284,285] name[285,289] )[289,290] {[291,292] name[294,297] name[298,303] =[304,305] num[306,307] ;[307,308] while[310,315] ([316,317] name[317,322] ++/--[322,324] </>/<=/>=[325,326] num[327,328] )[328,329] name[330,334] :[334,335] {[336,337] break[340,345] name[346,350] ;[350,351] }[353,354] for[356,359] ([360,361] const[361,366] name[367,371] name[372,374] name[375,379] )[379,380] name[381,385] :[385,386] {[387,388] break[391,396] name[397,401] ;[401,402] }[404,405] return[407,413] name[414,419] ;[419,420] }[421,422] comment[423,471|425,471|423,425]// function[472,480] name[481,485] ([485,486] name[486,490] )[490,491] {[492,493] name[495,500] :[500,501] {[502,503] name[506,511] :[511,512] {[513,514] if[518,520] ([521,522] name[522,526] .[526,527] name[527,533] )[533,534] break[535,540] name[541,546] ;[546,547] name[551,555] .[555,556] name[556,560] ([560,561] string[561,568|562,567]="inner" )[568,569] ;[569,570] }[573,574] name[577,584] .[584,585] name[585,588] ([588,589] name[589,593] .[593,594] name[594,600] )[600,601] ;[601,602] }[604,605] return[607,613] name[614,618] ;[618,619] }[620,621] name[622,629] .[629,630] name[630,633] ([633,634] name[634,640] ([640,641] [[641,642] ][642,643] )[643,644] ,[644,645] name[646,650] ([650,651] [[651,652] num[652,653] ,[653,654] num[655,656] ][656,657] )[657,658] ,[658,659] name[660,664] ([664,665] [[665,666] ][666,667] )[667,668] ,[668,669] name[670,674] ([674,675] [[675,676] num[676,677] ][677,678] )[678,679] )[679,680] ;[680,681] end=682
```

## parses: tree

```
Program[0,682] sourceType="module"
  body[0]: FunctionDeclaration[81,216]
    id: Identifier[90,96] name="nested"
    params: Identifier[97,101] name="list"
    body: BlockStatement[103,216]
      body[0]: LabeledStatement[106,132]
        label: Identifier[106,111] name="outer"
        body: LabeledStatement[113,132]
          label: Identifier[113,118] name="inner"
          body: BreakStatement[120,132]
            label: Identifier[126,131] name="outer"
      body[1]: LabeledStatement[134,200]
        label: Identifier[134,139] name="first"
        body: BlockStatement[141,200]
          body: LabeledStatement[145,197]
            label: Identifier[145,151] name="second"
            body: BlockStatement[153,197]
              body[0]: ExpressionStatement[158,177]
                expression: CallExpression[158,176]
                  callee: MemberExpression[158,167]
                    object: Identifier[158,162] name="list"
                    property: Identifier[163,167] name="push"
                  arguments: Literal[168,175] value="block" raw="\"block\""
              body[1]: BreakStatement[181,193]
                label: Identifier[187,192] name="first"
      body[2]: ReturnStatement[202,214]
        argument: Identifier[209,213] name="list"
  body[1]: FunctionDeclaration[271,422]
    id: Identifier[280,284] name="body"
    params: Identifier[285,289] name="list"
    body: BlockStatement[291,422]
      body[0]: VariableDeclaration[294,308] kind="let"
        declarations: VariableDeclarator[298,307]
          id: Identifier[298,303] name="count"
          init: Literal[306,307] value=0 raw="0"
      body[1]: WhileStatement[310,354]
        test: BinaryExpression[317,328] operator="<"
          left: UpdateExpression[317,324] operator="++"
            argument: Identifier[317,322] name="count"
          right: Literal[327,328] value=2 raw="2"
        body: LabeledStatement[330,354]
          label: Identifier[330,334] name="step"
          body: BlockStatement[336,354]
            body: BreakStatement[340,351]
              label: Identifier[346,350] name="step"
      body[2]: ForOfStatement[356,405]
        left: VariableDeclaration[361,371] kind="const"
          declarations: VariableDeclarator[367,371]
            id: Identifier[367,371] name="item"
        right: Identifier[375,379] name="list"
        body: LabeledStatement[381,405]
          label: Identifier[381,385] name="skip"
          body: BlockStatement[387,405]
            body: BreakStatement[391,402]
              label: Identifier[397,401] name="skip"
      body[3]: ReturnStatement[407,420]
        argument: Identifier[414,419] name="count"
  body[2]: FunctionDeclaration[472,621]
    id: Identifier[481,485] name="kept"
    params: Identifier[486,490] name="list"
    body: BlockStatement[492,621]
      body[0]: LabeledStatement[495,605]
        label: Identifier[495,500] name="outer"
        body: BlockStatement[502,605]
          body[0]: LabeledStatement[506,574]
            label: Identifier[506,511] name="inner"
            body: BlockStatement[513,574]
              body[0]: IfStatement[518,547]
                test: MemberExpression[522,533]
                  object: Identifier[522,526] name="list"
                  property: Identifier[527,533] name="length"
                consequent: BreakStatement[535,547]
                  label: Identifier[541,546] name="outer"
              body[1]: ExpressionStatement[551,570]
                expression: CallExpression[551,569]
                  callee: MemberExpression[551,560]
                    object: Identifier[551,555] name="list"
                    property: Identifier[556,560] name="push"
                  arguments: Literal[561,568] value="inner" raw="\"inner\""
          body[1]: ExpressionStatement[577,602]
            expression: CallExpression[577,601]
              callee: MemberExpression[577,588]
                object: Identifier[577,584] name="console"
                property: Identifier[585,588] name="log"
              arguments: MemberExpression[589,600]
                object: Identifier[589,593] name="list"
                property: Identifier[594,600] name="length"
      body[1]: ReturnStatement[607,619]
        argument: Identifier[614,618] name="list"
  body[3]: ExpressionStatement[622,681]
    expression: CallExpression[622,680]
      callee: MemberExpression[622,633]
        object: Identifier[622,629] name="console"
        property: Identifier[630,633] name="log"
      arguments[0]: CallExpression[634,644]
        callee: Identifier[634,640] name="nested"
        arguments: ArrayExpression[641,643]
      arguments[1]: CallExpression[646,658]
        callee: Identifier[646,650] name="body"
        arguments: ArrayExpression[651,657]
          elements[0]: Literal[652,653] value=1 raw="1"
          elements[1]: Literal[655,656] value=2 raw="2"
      arguments[2]: CallExpression[660,668]
        callee: Identifier[660,664] name="kept"
        arguments: ArrayExpression[665,667]
      arguments[3]: CallExpression[670,679]
        callee: Identifier[670,674] name="kept"
        arguments: ArrayExpression[675,678]
          elements: Literal[676,677] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function nested(list) {
  outer: inner: break outer;
  first: {
    second: {
      list.push("block");
      break first;
    }
  }
  return list;
}
function body(list) {
  let count = 0;
  while (count++ < 2) step: {
    break step;
  }
  for (const item of list) skip: {
    break skip;
  }
  return count;
}
function kept(list) {
  outer: {
    inner: {
      if (list.length) break outer;
      list.push("inner");
    }
    console.log(list.length);
  }
  return list;
}
console.log(nested([]), body([1, 2]), kept([]), kept([0]));
```

## prints {"mode":"minify"}: code

```
function nested(list){outer:inner:break outer;first:{second:{list.push("block");break first}}return list}function body(list){let count=0;while(count++<2)step:{break step}for(const item of list)skip:{break skip}return count}function kept(list){outer:{inner:{if(list.length)break outer;list.push("inner")}console.log(list.length)}return list}console.log(nested([]),body([1,2]),kept([]),kept([0]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function nested(list){return list.push("block"),list}function body(list){let count=0;for(;count++<2;);for(let item of list);return count}function kept(list){outer:{if(list.length)break outer;list.push("inner"),console.log(list.length)}return list}console.log(nested([]),body([1,2]),kept([]),kept([0]));
```

## prints {"mode":"minify","compress":{}}: code

```
function nested(t){return t.push("block"),t}function body(t){let e=0;for(;e++<2;);for(let e of t);return e}function kept(t){t:{if(t.length)break t;t.push("inner"),console.log(t.length)}return t}console.log(nested([]),body([1,2]),kept([]),kept([0]));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function nested(list){return list.push("block"),list}function body(list){let count=0;for(;count++<2;);for(let item of list);return count}function kept(list){outer:{if(list.length)break outer;list.push("inner"),console.log(list.length)}return list}console.log(nested([]),body([1,2]),kept([]),kept([0]));
```

## prints {"mode":"copy"}: code

```
// A label whose body went labels nothing, though an outer label's `break` went.
function nested(list) {
	outer: inner: break outer;
	first: {
		second: {
			list.push("block");
			break first;
		}
	}
	return list;
}
// As a loop's body, it prints as an empty statement.
function body(list) {
	let count = 0;
	while (count++ < 2) step: {
		break step;
	}
	for (const item of list) skip: {
		break skip;
	}
	return count;
}
// A `break` running on past the label keeps it.
function kept(list) {
	outer: {
		inner: {
			if (list.length) break outer;
			list.push("inner");
		}
		console.log(list.length);
	}
	return list;
}
console.log(nested([]), body([1, 2]), kept([]), kept([0]));

```
