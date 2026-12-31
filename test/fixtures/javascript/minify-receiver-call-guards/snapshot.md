## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] {[11,12] name[14,17] name[18,24] ([24,25] )[25,26] {[27,28] name[31,38] .[38,39] name[39,42] ([42,43] string[43,49|44,48]="read" )[49,50] ;[50,51] return[54,60] {[61,62] name[63,69] ([69,70] )[70,71] {[72,73] name[74,81] .[81,82] name[82,85] ([85,86] name[86,95] [[95,96] num[96,97] ][97,98] ==/!=/===/!==[99,102] name[103,107] )[107,108] ;[108,109] }[110,111] }[112,113] ;[113,114] }[116,117] }[118,119] ;[119,120] if[121,123] ([124,125] name[125,129] &&[130,132] name[133,137] .[137,138] name[138,144] )[144,145] name[146,150] .[150,151] name[151,157] .[157,158] name[158,164] ([164,165] name[165,169] )[169,170] ;[170,171] if[172,174] ([175,176] name[176,180] .[180,181] name[181,187] )[187,188] name[189,193] .[193,194] name[194,200] ([200,201] name[201,205] )[205,206] ;[206,207] if[208,210] ([211,212] name[212,216] .[216,217] name[217,222] )[222,223] name[224,228] .[228,229] name[229,234] .[234,235] name[235,241] ([241,242] name[242,246] )[246,247] ;[247,248] if[249,251] ([252,253] name[253,257] .[257,258] name[258,262] )[262,263] name[264,268] .[268,269] name[269,273] .[273,274] name[274,280] ([280,281] name[281,285] )[285,286] ;[286,287] if[288,290] ([291,292] name[292,296] .[296,297] name[297,303] )[303,304] name[305,309] .[309,310] name[310,316] .[316,317] name[317,323] ([323,324] name[324,328] )[328,329] ;[329,330] if[331,333] ([334,335] name[335,339] .[339,340] name[340,345] )[345,346] name[347,351] .[351,352] name[352,357] ([357,358] name[358,362] )[362,363] ;[363,364] end=365
```

## parses: tree

```
Program[0,365] sourceType="module"
  body[0]: VariableDeclaration[0,120] kind="var"
    declarations: VariableDeclarator[4,119]
      id: Identifier[4,8] name="node"
      init: ObjectExpression[11,119]
        properties: Property[14,117] kind="get"
          key: Identifier[18,24] name="parent"
          value: FunctionExpression[24,117]
            body: BlockStatement[27,117]
              body[0]: ExpressionStatement[31,51]
                expression: CallExpression[31,50]
                  callee: MemberExpression[31,42]
                    object: Identifier[31,38] name="console"
                    property: Identifier[39,42] name="log"
                  arguments: Literal[43,49] value="read" raw="\"read\""
              body[1]: ReturnStatement[54,114]
                argument: ObjectExpression[61,113]
                  properties: Property[63,111] method kind="init"
                    key: Identifier[63,69] name="remove"
                    value: FunctionExpression[69,111]
                      body: BlockStatement[72,111]
                        body: ExpressionStatement[74,109]
                          expression: CallExpression[74,108]
                            callee: MemberExpression[74,85]
                              object: Identifier[74,81] name="console"
                              property: Identifier[82,85] name="log"
                            arguments: BinaryExpression[86,107] operator="==="
                              left: MemberExpression[86,98] computed
                                object: Identifier[86,95] name="arguments"
                                property: Literal[96,97] value=0 raw="0"
                              right: Identifier[103,107] name="node"
  body[1]: IfStatement[121,171]
    test: LogicalExpression[125,144] operator="&&"
      left: Identifier[125,129] name="node"
      right: MemberExpression[133,144]
        object: Identifier[133,137] name="node"
        property: Identifier[138,144] name="parent"
    consequent: ExpressionStatement[146,171]
      expression: CallExpression[146,170]
        callee: MemberExpression[146,164]
          object: MemberExpression[146,157]
            object: Identifier[146,150] name="node"
            property: Identifier[151,157] name="parent"
          property: Identifier[158,164] name="remove"
        arguments: Identifier[165,169] name="node"
  body[2]: IfStatement[172,207]
    test: MemberExpression[176,187]
      object: Identifier[176,180] name="node"
      property: Identifier[181,187] name="before"
    consequent: ExpressionStatement[189,207]
      expression: CallExpression[189,206]
        callee: MemberExpression[189,200]
          object: Identifier[189,193] name="node"
          property: Identifier[194,200] name="before"
        arguments: Identifier[201,205] name="node"
  body[3]: IfStatement[208,248]
    test: MemberExpression[212,222]
      object: Identifier[212,216] name="node"
      property: Identifier[217,222] name="first"
    consequent: ExpressionStatement[224,248]
      expression: CallExpression[224,247]
        callee: MemberExpression[224,241]
          object: MemberExpression[224,234]
            object: Identifier[224,228] name="node"
            property: Identifier[229,234] name="first"
          property: Identifier[235,241] name="detach"
        arguments: Identifier[242,246] name="node"
  body[4]: IfStatement[249,287]
    test: MemberExpression[253,262]
      object: Identifier[253,257] name="node"
      property: Identifier[258,262] name="last"
    consequent: ExpressionStatement[264,287]
      expression: CallExpression[264,286]
        callee: MemberExpression[264,280]
          object: MemberExpression[264,273]
            object: Identifier[264,268] name="node"
            property: Identifier[269,273] name="last"
          property: Identifier[274,280] name="detach"
        arguments: Identifier[281,285] name="node"
  body[5]: IfStatement[288,330]
    test: MemberExpression[292,303]
      object: Identifier[292,296] name="node"
      property: Identifier[297,303] name="parent"
    consequent: ExpressionStatement[305,330]
      expression: CallExpression[305,329]
        callee: MemberExpression[305,323]
          object: MemberExpression[305,316]
            object: Identifier[305,309] name="node"
            property: Identifier[310,316] name="parent"
          property: Identifier[317,323] name="remove"
        arguments: Identifier[324,328] name="node"
  body[6]: IfStatement[331,364]
    test: MemberExpression[335,345]
      object: Identifier[335,339] name="node"
      property: Identifier[340,345] name="after"
    consequent: ExpressionStatement[347,364]
      expression: CallExpression[347,363]
        callee: MemberExpression[347,357]
          object: Identifier[347,351] name="node"
          property: Identifier[352,357] name="after"
        arguments: Identifier[358,362] name="node"
```

## prints {"mode":"beautify"}: code

```
var node = {
  get parent() {
    console.log("read");
    return {
      remove() {
        console.log(arguments[0] === node);
      },
    };
  },
};
if (node && node.parent) node.parent.remove(node);
if (node.before) node.before(node);
if (node.first) node.first.detach(node);
if (node.last) node.last.detach(node);
if (node.parent) node.parent.remove(node);
if (node.after) node.after(node);
```

## prints {"mode":"minify"}: code

```
var node={get parent(){console.log("read");return{remove(){console.log(arguments[0]===node)}}}};if(node&&node.parent)node.parent.remove(node);if(node.before)node.before(node);if(node.first)node.first.detach(node);if(node.last)node.last.detach(node);if(node.parent)node.parent.remove(node);if(node.after)node.after(node);
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
var node={get parent(){return console.log("read"),{remove(){console.log(arguments[0]===node)}}}};node&&node.parent&&node.parent.remove(node),node.before&&node.before(node),node.first&&node.first.detach(node),node.last&&node.last.detach(node),node.parent&&node.parent.remove(node),node.after&&node.after(node);
```

## prints {"mode":"copy"}: code

```
var node = {
	get parent() {
		console.log("read");
		return { remove() { console.log(arguments[0] === node); } };
	}
};
if (node && node.parent) node.parent.remove(node);
if (node.before) node.before(node);
if (node.first) node.first.detach(node);
if (node.last) node.last.detach(node);
if (node.parent) node.parent.remove(node);
if (node.after) node.after(node);

```
