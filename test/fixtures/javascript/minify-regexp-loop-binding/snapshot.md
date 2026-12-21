## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] ,[18,19] name[20,27] )[27,28] {[29,30] name[32,35] name[36,41] ;[41,42] while[44,49] ([50,51] name[51,56] =[57,58] name[59,66] .[66,67] name[67,71] ([71,72] name[72,76] )[76,77] )[77,78] {[79,80] name[83,90] .[90,91] name[91,94] ([94,95] name[95,100] .[100,101] name[101,106] )[106,107] ;[107,108] }[110,111] }[112,113] name[114,118] ([118,119] string[119,125|120,124]="abab" ,[125,126] regexp[127,131|128,129|130,131]=/b/g )[131,132] ;[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: FunctionDeclaration[0,113]
    id: Identifier[9,13] name="scan"
    params[0]: Identifier[14,18] name="text"
    params[1]: Identifier[20,27] name="pattern"
    body: BlockStatement[29,113]
      body[0]: VariableDeclaration[32,42] kind="let"
        declarations: VariableDeclarator[36,41]
          id: Identifier[36,41] name="match"
      body[1]: WhileStatement[44,111]
        test: AssignmentExpression[51,77] operator="="
          left: Identifier[51,56] name="match"
          right: CallExpression[59,77]
            callee: MemberExpression[59,71]
              object: Identifier[59,66] name="pattern"
              property: Identifier[67,71] name="exec"
            arguments: Identifier[72,76] name="text"
        body: BlockStatement[79,111]
          body: ExpressionStatement[83,108]
            expression: CallExpression[83,107]
              callee: MemberExpression[83,94]
                object: Identifier[83,90] name="console"
                property: Identifier[91,94] name="log"
              arguments: MemberExpression[95,106]
                object: Identifier[95,100] name="match"
                property: Identifier[101,106] name="index"
  body[1]: ExpressionStatement[114,133]
    expression: CallExpression[114,132]
      callee: Identifier[114,118] name="scan"
      arguments[0]: Literal[119,125] value="abab" raw="\"abab\""
      arguments[1]: Literal[127,131] raw="/b/g"
```

## prints {"mode":"beautify"}: code

```
function scan(text, pattern) {
  let match;
  while (match = pattern.exec(text)) {
    console.log(match.index);
  }
}
scan("abab", /b/g);
```

## prints {"mode":"minify"}: code

```
function scan(text,pattern){let match;while(match=pattern.exec(text)){console.log(match.index)}}scan("abab",/b/g);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
for(let pattern=/b/g,match;match=pattern.exec("abab");)console.log(match.index);
```

## prints {"mode":"copy"}: code

```
function scan(text, pattern) {
	let match;
	while (match = pattern.exec(text)) {
		console.log(match.index);
	}
}
scan("abab", /b/g);

```
