## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,28] ([28,29] name[29,32] )[32,33] {[34,35] var[37,40] name[41,46] =[47,48] num[49,50] ;[50,51] if[53,55] ([56,57] name[57,62] )[62,63] name[64,67] .[67,68] name[68,72] ([72,73] string[73,79|74,78]="kept" )[79,80] ;[80,81] else[83,87] name[88,91] .[91,92] name[92,96] ([96,97] string[97,104|98,103]="never" )[104,105] ;[105,106] return[108,114] name[115,118] ;[118,119] }[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body: ExportDefaultDeclaration[0,121]
    declaration: FunctionDeclaration[15,121]
      id: Identifier[24,28] name="pick"
      params: Identifier[29,32] name="log"
      body: BlockStatement[34,121]
        body[0]: VariableDeclaration[37,51] kind="var"
          declarations: VariableDeclarator[41,50]
            id: Identifier[41,46] name="known"
            init: Literal[49,50] value=1 raw="1"
        body[1]: IfStatement[53,106]
          test: Identifier[57,62] name="known"
          consequent: ExpressionStatement[64,81]
            expression: CallExpression[64,80]
              callee: MemberExpression[64,72]
                object: Identifier[64,67] name="log"
                property: Identifier[68,72] name="push"
              arguments: Literal[73,79] value="kept" raw="\"kept\""
          alternate: ExpressionStatement[88,106]
            expression: CallExpression[88,105]
              callee: MemberExpression[88,96]
                object: Identifier[88,91] name="log"
                property: Identifier[92,96] name="push"
              arguments: Literal[97,104] value="never" raw="\"never\""
        body[2]: ReturnStatement[108,119]
          argument: Identifier[115,118] name="log"
```

## prints {"mode":"beautify"}: code

```
export default function pick(log) {
  var known = 1;
  if (known) log.push("kept"); else log.push("never");
  return log;
}
```

## prints {"mode":"minify"}: code

```
export default function pick(log){var known=1;if(known)log.push("kept");else log.push("never");return log}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
export default function pick(log){return log.push("kept"),log}
```

## prints {"mode":"copy"}: code

```
export default function pick(log) {
	var known = 1;
	if (known) log.push("kept");
	else log.push("never");
	return log;
}

```
