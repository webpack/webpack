## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] ,[18,19] name[20,23] )[23,24] {[25,26] name[28,35] .[35,36] name[36,39] ([39,40] string[43,90|44,89]="Component \"%s\" contains the string ref \"%s\". " +/-[91,92] string[96,164|97,163]="Support for string refs will be removed in a future major release." ,[164,165] name[168,172] ,[172,173] name[176,179] )[181,182] ;[182,183] }[184,185] function[186,194] name[195,201] ([201,202] )[202,203] {[204,205] return[207,213] string[214,225|215,224]="Say \"hi\" " +/-[226,227] string[228,238|229,237]="or \"bye\"" ;[238,239] }[240,241] function[242,250] name[251,258] ([258,259] )[259,260] {[261,262] return[264,270] string[271,278|272,277]="tab\t" +/-[279,280] string[281,292|282,291]="new\nline" ;[292,293] }[294,295] name[296,300] ([300,301] string[301,304|302,303]="a" ,[304,305] string[306,309|307,308]="b" )[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[324,330] ([330,331] )[331,332] ,[332,333] name[334,341] ([341,342] )[342,343] )[343,344] ;[344,345] function[346,354] name[355,360] ([360,361] )[361,362] {[363,364] return[366,372] string[373,379|374,378]="''''" +/-[380,381] string[382,388|383,387]="\"\"\"\"" ;[388,389] }[390,391] name[392,399] .[399,400] name[400,403] ([403,404] name[404,409] ([409,410] )[410,411] )[411,412] ;[412,413] end=414
```

## parses: tree

```
Program[0,414] sourceType="module"
  body[0]: FunctionDeclaration[0,185]
    id: Identifier[9,13] name="warn"
    params[0]: Identifier[14,18] name="name"
    params[1]: Identifier[20,23] name="ref"
    body: BlockStatement[25,185]
      body: ExpressionStatement[28,183]
        expression: CallExpression[28,182]
          callee: MemberExpression[28,39]
            object: Identifier[28,35] name="console"
            property: Identifier[36,39] name="log"
          arguments[0]: BinaryExpression[43,164] operator="+"
            left: Literal[43,90] value="Component \"%s\" contains the string ref \"%s\". " raw="'Component \"%s\" contains the string ref \"%s\". '"
            right: Literal[96,164] value="Support for string refs will be removed in a future major release." raw="\"Support for string refs will be removed in a future major release.\""
          arguments[1]: Identifier[168,172] name="name"
          arguments[2]: Identifier[176,179] name="ref"
  body[1]: FunctionDeclaration[186,241]
    id: Identifier[195,201] name="quoted"
    body: BlockStatement[204,241]
      body: ReturnStatement[207,239]
        argument: BinaryExpression[214,238] operator="+"
          left: Literal[214,225] value="Say \"hi\" " raw="'Say \"hi\" '"
          right: Literal[228,238] value="or \"bye\"" raw="'or \"bye\"'"
  body[2]: FunctionDeclaration[242,295]
    id: Identifier[251,258] name="escaped"
    body: BlockStatement[261,295]
      body: ReturnStatement[264,293]
        argument: BinaryExpression[271,292] operator="+"
          left: Literal[271,278] value="tab\t" raw="\"tab\\t\""
          right: Literal[281,292] value="new\nline" raw="\"new\\nline\""
  body[3]: ExpressionStatement[296,311]
    expression: CallExpression[296,310]
      callee: Identifier[296,300] name="warn"
      arguments[0]: Literal[301,304] value="a" raw="\"a\""
      arguments[1]: Literal[306,309] value="b" raw="\"b\""
  body[4]: ExpressionStatement[312,345]
    expression: CallExpression[312,344]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments[0]: CallExpression[324,332]
        callee: Identifier[324,330] name="quoted"
      arguments[1]: CallExpression[334,343]
        callee: Identifier[334,341] name="escaped"
  body[5]: FunctionDeclaration[346,391]
    id: Identifier[355,360] name="mixed"
    body: BlockStatement[363,391]
      body: ReturnStatement[366,389]
        argument: BinaryExpression[373,388] operator="+"
          left: Literal[373,379] value="''''" raw="\"''''\""
          right: Literal[382,388] value="\"\"\"\"" raw="'\"\"\"\"'"
  body[6]: ExpressionStatement[392,413]
    expression: CallExpression[392,412]
      callee: MemberExpression[392,403]
        object: Identifier[392,399] name="console"
        property: Identifier[400,403] name="log"
      arguments: CallExpression[404,411]
        callee: Identifier[404,409] name="mixed"
```

## prints {"mode":"beautify"}: code

```
function warn(name, ref) {
  console.log(
    'Component "%s" contains the string ref "%s". ' +
      "Support for string refs will be removed in a future major release.",
    name,
    ref
  );
}
function quoted() {
  return 'Say "hi" ' + 'or "bye"';
}
function escaped() {
  return "tab\t" + "new\nline";
}
warn("a", "b");
console.log(quoted(), escaped());
function mixed() {
  return "''''" + '""""';
}
console.log(mixed());
```

## prints {"mode":"minify"}: code

```
function warn(name,ref){console.log('Component "%s" contains the string ref "%s". '+"Support for string refs will be removed in a future major release.",name,ref)}function quoted(){return'Say "hi" '+'or "bye"'}function escaped(){return"tab\t"+"new\nline"}warn("a","b");console.log(quoted(),escaped());function mixed(){return"''''"+'""""'}console.log(mixed());
```

## prints {"mode":"copy"}: code

```
function warn(name, ref) {
	console.log(
		'Component "%s" contains the string ref "%s". ' +
			"Support for string refs will be removed in a future major release.",
		name,
		ref
	);
}
function quoted() {
	return 'Say "hi" ' + 'or "bye"';
}
function escaped() {
	return "tab\t" + "new\nline";
}
warn("a", "b");
console.log(quoted(), escaped());
function mixed() {
	return "''''" + '""""';
}
console.log(mixed());

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function warn(name,ref){console.log('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release.',name,ref)}function quoted(){return'Say "hi" or "bye"'}function escaped(){return"tab\tnew\nline"}warn("a","b"),console.log(quoted(),escaped());function mixed(){return"''''"+'""""'}console.log(mixed());
```
