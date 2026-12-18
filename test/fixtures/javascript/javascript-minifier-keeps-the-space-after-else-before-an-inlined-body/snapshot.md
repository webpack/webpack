## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] const[21,26] name[27,30] =[31,32] string[33,40|34,39]="shown" ;[40,41] if[43,45] ([46,47] name[47,57] .[57,58] name[58,63] .[63,64] name[64,67] ([67,68] name[68,71] )[71,72] ==/!=/===/!==[73,76] true[77,81] )[81,82] {[83,84] name[87,97] .[97,98] name[98,102] ([102,103] string[103,115|104,114]="first time" )[115,116] ;[116,117] }[119,120] }[121,122] export[123,129] function[130,138] name[139,142] ([142,143] name[143,144] )[144,145] {[146,147] if[149,151] ([152,153] name[153,154] )[154,155] {[156,157] for[160,163] ([164,165] const[165,170] name[171,175] name[176,178] name[179,180] )[180,181] name[182,192] .[192,193] name[193,197] ([197,198] name[198,202] )[202,203] ;[203,204] }[206,207] else[208,212] {[213,214] name[217,223] ([223,224] )[224,225] ;[225,226] }[228,229] }[230,231] end=232
```

## parses: tree

```
Program[0,232] sourceType="module"
  body[0]: FunctionDeclaration[0,122]
    id: Identifier[9,15] name="notify"
    body: BlockStatement[18,122]
      body[0]: VariableDeclaration[21,41] kind="const"
        declarations: VariableDeclarator[27,40]
          id: Identifier[27,30] name="key"
          init: Literal[33,40] value="shown" raw="\"shown\""
      body[1]: IfStatement[43,120]
        test: BinaryExpression[47,81] operator="!=="
          left: CallExpression[47,72]
            callee: MemberExpression[47,67]
              object: MemberExpression[47,63]
                object: Identifier[47,57] name="globalThis"
                property: Identifier[58,63] name="state"
              property: Identifier[64,67] name="get"
            arguments: Identifier[68,71] name="key"
          right: Literal[77,81] value=true raw="true"
        consequent: BlockStatement[83,120]
          body: ExpressionStatement[87,117]
            expression: CallExpression[87,116]
              callee: MemberExpression[87,102]
                object: Identifier[87,97] name="globalThis"
                property: Identifier[98,102] name="show"
              arguments: Literal[103,115] value="first time" raw="\"first time\""
  body[1]: ExportNamedDeclaration[123,231]
    declaration: FunctionDeclaration[130,231]
      id: Identifier[139,142] name="run"
      params: Identifier[143,144] name="a"
      body: BlockStatement[146,231]
        body: IfStatement[149,229]
          test: Identifier[153,154] name="a"
          consequent: BlockStatement[156,207]
            body: ForOfStatement[160,204]
              left: VariableDeclaration[165,175] kind="const"
                declarations: VariableDeclarator[171,175]
                  id: Identifier[171,175] name="item"
              right: Identifier[179,180] name="a"
              body: ExpressionStatement[182,204]
                expression: CallExpression[182,203]
                  callee: MemberExpression[182,197]
                    object: Identifier[182,192] name="globalThis"
                    property: Identifier[193,197] name="next"
                  arguments: Identifier[198,202] name="item"
          alternate: BlockStatement[213,229]
            body: ExpressionStatement[217,226]
              expression: CallExpression[217,225]
                callee: Identifier[217,223] name="notify"
```

## prints {"mode":"beautify"}: code

```
function notify() {
  const key = "shown";
  if (globalThis.state.get(key) !== true) {
    globalThis.show("first time");
  }
}
export function run(a) {
  if (a) {
    for (const item of a) globalThis.next(item);
  } else {
    notify();
  }
}
```

## prints {"mode":"minify"}: code

```
function notify(){const key="shown";if(globalThis.state.get(key)!==true){globalThis.show("first time")}}export function run(a){if(a){for(const item of a)globalThis.next(item)}else{notify()}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module"}: code

```
export function run(t){if(t)for(let o of t)globalThis.next(o);else globalThis.state.get("shown")!==!0&&globalThis.show("first time")}
```

## prints {"mode":"copy"}: code

```
function notify() {
	const key = "shown";
	if (globalThis.state.get(key) !== true) {
		globalThis.show("first time");
	}
}
export function run(a) {
	if (a) {
		for (const item of a) globalThis.next(item);
	} else {
		notify();
	}
}

```
