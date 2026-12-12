## tokenizes: tokens

```
function[0,8] name[9,19] ([19,20] name[20,25] )[25,26] {[27,28] if[30,32] ([33,34] name[34,39] .[39,40] name[40,44] </>/<=/>=[45,46] num[47,48] )[48,49] {[50,51] var[54,57] name[58,64] =[65,66] name[67,76] ([76,77] name[77,82] )[82,83] ;[83,84] name[87,92] ([92,93] string[97,166|98,165]="Using UNSAFE_componentWillMount in strict mode is not recommended. " +/-[167,168] string[173,217|174,216]="Please update the following components: %s" ,[217,218] name[222,228] )[231,232] ;[232,233] }[235,236] }[237,238] function[239,247] name[248,262] ([262,263] name[263,268] )[268,269] {[270,271] var[273,276] name[277,283] =[284,285] name[286,295] ([295,296] name[296,301] )[301,302] ;[302,303] name[305,310] ([310,311] num[311,313]=1n +/-[314,315] num[316,318]=2n ,[318,319] name[320,326] )[326,327] ;[327,328] }[329,330] function[331,339] name[340,354] ([354,355] name[355,360] )[360,361] {[362,363] var[365,368] name[369,375] =[376,377] name[378,387] ([387,388] name[388,393] )[393,394] ;[394,395] name[397,402] ([402,403] regexp[403,406|404,405]=/a/ +/-[407,408] string[409,412|410,411]="b" ,[412,413] name[414,420] )[420,421] ;[421,422] }[423,424] name[425,431] .[431,432] name[432,439] =[440,441] {[442,443] name[444,454] ,[454,455] name[456,470] ,[470,471] name[472,486] }[487,488] ;[488,489] end=490
```

## parses: tree

```
Program[0,490] sourceType="module"
  body[0]: FunctionDeclaration[0,238]
    id: Identifier[9,19] name="warnUnsafe"
    params: Identifier[20,25] name="names"
    body: BlockStatement[27,238]
      body: IfStatement[30,236]
        test: BinaryExpression[34,48] operator=">"
          left: MemberExpression[34,44]
            object: Identifier[34,39] name="names"
            property: Identifier[40,44] name="size"
          right: Literal[47,48] value=0 raw="0"
        consequent: BlockStatement[50,236]
          body[0]: VariableDeclaration[54,84] kind="var"
            declarations: VariableDeclarator[58,83]
              id: Identifier[58,64] name="sorted"
              init: CallExpression[67,83]
                callee: Identifier[67,76] name="sortNames"
                arguments: Identifier[77,82] name="names"
          body[1]: ExpressionStatement[87,233]
            expression: CallExpression[87,232]
              callee: Identifier[87,92] name="error"
              arguments[0]: BinaryExpression[97,217] operator="+"
                left: Literal[97,166] value="Using UNSAFE_componentWillMount in strict mode is not recommended. " raw="\"Using UNSAFE_componentWillMount in strict mode is not recommended. \""
                right: Literal[173,217] value="Please update the following components: %s" raw="\"Please update the following components: %s\""
              arguments[1]: Identifier[222,228] name="sorted"
  body[1]: FunctionDeclaration[239,330]
    id: Identifier[248,262] name="keepsBigIntSum"
    params: Identifier[263,268] name="names"
    body: BlockStatement[270,330]
      body[0]: VariableDeclaration[273,303] kind="var"
        declarations: VariableDeclarator[277,302]
          id: Identifier[277,283] name="sorted"
          init: CallExpression[286,302]
            callee: Identifier[286,295] name="sortNames"
            arguments: Identifier[296,301] name="names"
      body[1]: ExpressionStatement[305,328]
        expression: CallExpression[305,327]
          callee: Identifier[305,310] name="error"
          arguments[0]: BinaryExpression[311,318] operator="+"
            left: Literal[311,313] value=1n raw="1n"
            right: Literal[316,318] value=2n raw="2n"
          arguments[1]: Identifier[320,326] name="sorted"
  body[2]: FunctionDeclaration[331,424]
    id: Identifier[340,354] name="keepsRegExpSum"
    params: Identifier[355,360] name="names"
    body: BlockStatement[362,424]
      body[0]: VariableDeclaration[365,395] kind="var"
        declarations: VariableDeclarator[369,394]
          id: Identifier[369,375] name="sorted"
          init: CallExpression[378,394]
            callee: Identifier[378,387] name="sortNames"
            arguments: Identifier[388,393] name="names"
      body[1]: ExpressionStatement[397,422]
        expression: CallExpression[397,421]
          callee: Identifier[397,402] name="error"
          arguments[0]: BinaryExpression[403,412] operator="+"
            left: Literal[403,406] raw="/a/"
            right: Literal[409,412] value="b" raw="\"b\""
          arguments[1]: Identifier[414,420] name="sorted"
  body[3]: ExpressionStatement[425,489]
    expression: AssignmentExpression[425,488] operator="="
      left: MemberExpression[425,439]
        object: Identifier[425,431] name="module"
        property: Identifier[432,439] name="exports"
      right: ObjectExpression[442,488]
        properties[0]: Property[444,454] shorthand kind="init"
          key: Identifier[444,454] name="warnUnsafe"
          value: Identifier[444,454] name="warnUnsafe"
        properties[1]: Property[456,470] shorthand kind="init"
          key: Identifier[456,470] name="keepsBigIntSum"
          value: Identifier[456,470] name="keepsBigIntSum"
        properties[2]: Property[472,486] shorthand kind="init"
          key: Identifier[472,486] name="keepsRegExpSum"
          value: Identifier[472,486] name="keepsRegExpSum"
```

## prints {"mode":"beautify"}: code

```
function warnUnsafe(names) {
  if (names.size > 0) {
    var sorted = sortNames(names);
    error(
      "Using UNSAFE_componentWillMount in strict mode is not recommended. " +
        "Please update the following components: %s",
      sorted
    );
  }
}
function keepsBigIntSum(names) {
  var sorted = sortNames(names);
  error(1n + 2n, sorted);
}
function keepsRegExpSum(names) {
  var sorted = sortNames(names);
  error(/a/ + "b", sorted);
}
module.exports =
  {
    warnUnsafe: warnUnsafe,
    keepsBigIntSum: keepsBigIntSum,
    keepsRegExpSum: keepsRegExpSum
  };
```

## prints {"mode":"minify"}: code

```
function warnUnsafe(names){if(names.size>0){var sorted=sortNames(names);error("Using UNSAFE_componentWillMount in strict mode is not recommended. "+"Please update the following components: %s",sorted)}}function keepsBigIntSum(names){var sorted=sortNames(names);error(1n+2n,sorted)}function keepsRegExpSum(names){var sorted=sortNames(names);error(/a/+"b",sorted)}module.exports={warnUnsafe:warnUnsafe,keepsBigIntSum:keepsBigIntSum,keepsRegExpSum:keepsRegExpSum};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function warnUnsafe(names){names.size>0&&error("Using UNSAFE_componentWillMount in strict mode is not recommended. Please update the following components: %s",sortNames(names))}function keepsBigIntSum(names){var sorted=sortNames(names);error(3n,sorted)}function keepsRegExpSum(names){var sorted=sortNames(names);error("/a/b",sorted)}module.exports={warnUnsafe:warnUnsafe,keepsBigIntSum:keepsBigIntSum,keepsRegExpSum:keepsRegExpSum};
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function warnUnsafe(names){names.size>0&&error(`Using UNSAFE_componentWillMount in strict mode is not recommended. Please update the following components: %s`,sortNames(names))}function keepsBigIntSum(names){var sorted=sortNames(names);error(3n,sorted)}function keepsRegExpSum(names){var sorted=sortNames(names);error(`/a/b`,sorted)}module.exports={warnUnsafe,keepsBigIntSum,keepsRegExpSum};
```

## prints {"mode":"copy"}: code

```
function warnUnsafe(names) {
	if (names.size > 0) {
		var sorted = sortNames(names);
		error(
			"Using UNSAFE_componentWillMount in strict mode is not recommended. " +
				"Please update the following components: %s",
			sorted
		);
	}
}
function keepsBigIntSum(names) {
	var sorted = sortNames(names);
	error(1n + 2n, sorted);
}
function keepsRegExpSum(names) {
	var sorted = sortNames(names);
	error(/a/ + "b", sorted);
}
module.exports = { warnUnsafe, keepsBigIntSum, keepsRegExpSum };

```
