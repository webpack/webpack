## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,155|82,155|80,82]// export[156,162] function[163,171] name[172,173] ([173,174] name[174,175] )[175,176] {[177,178] var[179,182] name[183,184] ;[184,185] return[186,192] ([193,194] name[194,195] =[196,197] ([198,199] ([199,200] )[200,201] =>[202,204] name[205,206] ?.[206,208] name[208,209] )[209,210] ([210,211] )[211,212] )[212,213] `[213,214] template[214,215] `[215,216] ;[216,217] }[218,219] export[220,226] function[227,235] name[236,237] ([237,238] name[238,239] )[239,240] {[241,242] var[243,246] name[247,248] ;[248,249] return[250,256] ([257,258] name[258,259] =[260,261] ([262,263] ([263,264] )[264,265] =>[266,268] name[269,270] ?.[270,272] ([272,273] )[273,274] )[274,275] ([275,276] )[276,277] )[277,278] `[278,279] template[279,280] `[280,281] ;[281,282] }[283,284] end=285
```

## parses: tree

```
Program[0,285] sourceType="module"
  body[0]: ExportNamedDeclaration[156,219]
    declaration: FunctionDeclaration[163,219]
      id: Identifier[172,173] name="a"
      params: Identifier[174,175] name="o"
      body: BlockStatement[177,219]
        body[0]: VariableDeclaration[179,185] kind="var"
          declarations: VariableDeclarator[183,184]
            id: Identifier[183,184] name="t"
        body[1]: ReturnStatement[186,217]
          argument: TaggedTemplateExpression[193,216]
            tag: AssignmentExpression[194,212] operator="="
              left: Identifier[194,195] name="t"
              right: CallExpression[198,212]
                callee: ArrowFunctionExpression[199,209] expression
                  body: ChainExpression[205,209]
                    expression: MemberExpression[205,209] optional
                      object: Identifier[205,206] name="o"
                      property: Identifier[208,209] name="f"
            quasi: TemplateLiteral[213,216]
              quasis: TemplateElement[214,215] value={"raw":"x","cooked":"x"} tail
  body[1]: ExportNamedDeclaration[220,284]
    declaration: FunctionDeclaration[227,284]
      id: Identifier[236,237] name="b"
      params: Identifier[238,239] name="f"
      body: BlockStatement[241,284]
        body[0]: VariableDeclaration[243,249] kind="var"
          declarations: VariableDeclarator[247,248]
            id: Identifier[247,248] name="t"
        body[1]: ReturnStatement[250,282]
          argument: TaggedTemplateExpression[257,281]
            tag: AssignmentExpression[258,277] operator="="
              left: Identifier[258,259] name="t"
              right: CallExpression[262,277]
                callee: ArrowFunctionExpression[263,274] expression
                  body: ChainExpression[269,274]
                    expression: CallExpression[269,274] optional
                      callee: Identifier[269,270] name="f"
            quasi: TemplateLiteral[278,281]
              quasis: TemplateElement[279,280] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
export function a(o) {
  var t;
  return (t = (() => o?.f)())`x`;
}
export function b(f) {
  var t;
  return (t = (() => f?.())())`x`;
}
```

## prints {"mode":"minify"}: code

```
export function a(o){var t;return(t=(()=>o?.f)())`x`}export function b(f){var t;return(t=(()=>f?.())())`x`}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
export function a(o){return(0,o?.f)`x`}export function b(f){return(f?.())`x`}
```

## prints {"mode":"copy"}: code

```
// Parenthesized, an optional member is still called with its object as `this`,
// so only past `0,` does the template call what the reduced call returned.
export function a(o) { var t; return (t = (() => o?.f)())`x`; }
export function b(f) { var t; return (t = (() => f?.())())`x`; }

```
