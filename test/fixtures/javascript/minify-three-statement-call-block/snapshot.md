## tokenizes: tokens

```
name[0,3] name[4,21] ;[21,22] function[24,32] name[33,54] ([54,55] name[55,64] )[64,65] {[66,67] name[72,89] =[90,91] name[92,101] ;[101,102] }[103,104] function[106,114] name[115,116] ([116,117] name[117,126] )[126,127] {[128,129] const[134,139] name[140,146] =[147,148] name[149,166] name[171,192] ([192,193] name[193,202] )[202,203] name[208,214] .[214,215] name[215,216] ([216,217] )[217,218] }[219,220] const[222,227] name[228,231] =[232,233] {[234,235] name[240,241] ([241,242] )[242,243] {[244,245] name[254,261] .[261,262] name[262,265] ([265,266] string[266,276|267,275]="call m()" )[276,277] }[282,283] }[284,285] try[287,290] {[291,292] name[297,298] ([298,299] name[299,302] )[302,303] }[304,305] catch[306,311] ([312,313] name[313,314] )[314,315] {[316,317] name[322,329] .[329,330] name[330,333] ([333,334] string[334,340|335,339]="PASS" )[340,341] }[342,343] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="let"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,21] name="current_component"
  body[1]: FunctionDeclaration[24,104]
    id: Identifier[33,54] name="set_current_component"
    params: Identifier[55,64] name="component"
    body: BlockStatement[66,104]
      body: ExpressionStatement[72,102]
        expression: AssignmentExpression[72,101] operator="="
          left: Identifier[72,89] name="current_component"
          right: Identifier[92,101] name="component"
  body[2]: FunctionDeclaration[106,220]
    id: Identifier[115,116] name="f"
    params: Identifier[117,126] name="component"
    body: BlockStatement[128,220]
      body[0]: VariableDeclaration[134,166] kind="const"
        declarations: VariableDeclarator[140,166]
          id: Identifier[140,146] name="parent"
          init: Identifier[149,166] name="current_component"
      body[1]: ExpressionStatement[171,203]
        expression: CallExpression[171,203]
          callee: Identifier[171,192] name="set_current_component"
          arguments: Identifier[193,202] name="component"
      body[2]: ExpressionStatement[208,218]
        expression: CallExpression[208,218]
          callee: MemberExpression[208,216]
            object: Identifier[208,214] name="parent"
            property: Identifier[215,216] name="m"
  body[3]: VariableDeclaration[222,285] kind="const"
    declarations: VariableDeclarator[228,285]
      id: Identifier[228,231] name="obj"
      init: ObjectExpression[234,285]
        properties: Property[240,283] method kind="init"
          key: Identifier[240,241] name="m"
          value: FunctionExpression[241,283]
            body: BlockStatement[244,283]
              body: ExpressionStatement[254,277]
                expression: CallExpression[254,277]
                  callee: MemberExpression[254,265]
                    object: Identifier[254,261] name="console"
                    property: Identifier[262,265] name="log"
                  arguments: Literal[266,276] value="call m()" raw="\"call m()\""
  body[4]: TryStatement[287,343]
    block: BlockStatement[291,305]
      body: ExpressionStatement[297,303]
        expression: CallExpression[297,303]
          callee: Identifier[297,298] name="f"
          arguments: Identifier[299,302] name="obj"
    handler: CatchClause[306,343]
      param: Identifier[313,314] name="e"
      body: BlockStatement[316,343]
        body: ExpressionStatement[322,341]
          expression: CallExpression[322,341]
            callee: MemberExpression[322,333]
              object: Identifier[322,329] name="console"
              property: Identifier[330,333] name="log"
            arguments: Literal[334,340] value="PASS" raw="'PASS'"
```

## prints {"mode":"beautify"}: code

```
let current_component;

function set_current_component(component) {
  current_component = component;
}

function f(component) {
  const parent = current_component;
  set_current_component(component);
  parent.m();
}

const obj = {
  m() {
    console.log("call m()");
  },
};

try {
  f(obj);
} catch (e) {
  console.log("PASS");
}
```

## prints {"mode":"minify"}: code

```
let current_component;function set_current_component(component){current_component=component}function f(component){const parent=current_component;set_current_component(component);parent.m()}const obj={m(){console.log("call m()")}};try{f(obj)}catch(e){console.log("PASS")}
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false}: code

```
let current_component,obj={m(){console.log("call m()")}};try{let parent=current_component;current_component=obj,parent.m()}catch(e){console.log("PASS")}
```

## prints {"mode":"copy"}: code

```
let current_component;

function set_current_component(component) {
    current_component = component;
}

function f(component) {
    const parent = current_component
    set_current_component(component)
    parent.m()
}

const obj = {
    m() {
        console.log("call m()")
    }
}

try {
    f(obj)
} catch (e) {
    console.log('PASS')
}

```
