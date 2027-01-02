## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[19,27] name[28,32] ([32,33] name[33,38] )[38,39] {[40,41] return[42,48] name[49,54] +/-[55,56] num[57,58] ;[58,59] }[60,61] name[66,76] .[76,77] name[77,84] =[85,86] class[87,92] {[93,94] name[103,114] ([114,115] name[115,123] =[124,125] name[126,130] )[130,131] {[132,133] this[134,138] .[138,139] name[139,147] =[148,149] name[150,158] ;[158,159] }[160,161] }[166,167] ;[167,168] }[169,170] )[170,171] ([171,172] )[172,173] ;[173,174] const[175,180] name[181,186] =[187,188] new[189,192] name[193,200] ([200,201] )[201,202] ;[202,203] const[204,209] name[210,216] =[217,218] new[219,222] name[223,230] ([230,231] )[231,232] ;[232,233] name[234,241] .[241,242] name[242,245] ([245,246] name[246,251] .[251,252] name[252,260] ==/!=/===/!==[261,264] name[265,271] .[271,272] name[272,280] ,[280,281] name[282,287] .[287,288] name[288,296] ([296,297] num[297,298] )[298,299] )[299,300] ;[300,301] name[302,309] .[309,310] name[310,313] ([313,314] new[314,317] name[318,325] ([325,326] null[326,330] )[330,331] .[331,332] name[332,340] )[340,341] ;[341,342] end=343
```

## parses: tree

```
Program[0,343] sourceType="module"
  body[0]: ExpressionStatement[0,174]
    expression: CallExpression[0,173]
      callee: FunctionExpression[1,170]
        body: BlockStatement[13,170]
          body[0]: FunctionDeclaration[19,61]
            id: Identifier[28,32] name="load"
            params: Identifier[33,38] name="value"
            body: BlockStatement[40,61]
              body: ReturnStatement[42,59]
                argument: BinaryExpression[49,58] operator="+"
                  left: Identifier[49,54] name="value"
                  right: Literal[57,58] value=1 raw="1"
          body[1]: ExpressionStatement[66,168]
            expression: AssignmentExpression[66,167] operator="="
              left: MemberExpression[66,84]
                object: Identifier[66,76] name="globalThis"
                property: Identifier[77,84] name="Service"
              right: ClassExpression[87,167]
                body: ClassBody[93,167]
                  body: MethodDefinition[103,161] kind="constructor"
                    key: Identifier[103,114] name="constructor"
                    value: FunctionExpression[114,161]
                      params: AssignmentPattern[115,130]
                        left: Identifier[115,123] name="callback"
                        right: Identifier[126,130] name="load"
                      body: BlockStatement[132,161]
                        body: ExpressionStatement[134,159]
                          expression: AssignmentExpression[134,158] operator="="
                            left: MemberExpression[134,147]
                              object: ThisExpression[134,138]
                              property: Identifier[139,147] name="callback"
                            right: Identifier[150,158] name="callback"
  body[1]: VariableDeclaration[175,203] kind="const"
    declarations: VariableDeclarator[181,202]
      id: Identifier[181,186] name="first"
      init: NewExpression[189,202]
        callee: Identifier[193,200] name="Service"
  body[2]: VariableDeclaration[204,233] kind="const"
    declarations: VariableDeclarator[210,232]
      id: Identifier[210,216] name="second"
      init: NewExpression[219,232]
        callee: Identifier[223,230] name="Service"
  body[3]: ExpressionStatement[234,301]
    expression: CallExpression[234,300]
      callee: MemberExpression[234,245]
        object: Identifier[234,241] name="console"
        property: Identifier[242,245] name="log"
      arguments[0]: BinaryExpression[246,280] operator="==="
        left: MemberExpression[246,260]
          object: Identifier[246,251] name="first"
          property: Identifier[252,260] name="callback"
        right: MemberExpression[265,280]
          object: Identifier[265,271] name="second"
          property: Identifier[272,280] name="callback"
      arguments[1]: CallExpression[282,299]
        callee: MemberExpression[282,296]
          object: Identifier[282,287] name="first"
          property: Identifier[288,296] name="callback"
        arguments: Literal[297,298] value=2 raw="2"
  body[4]: ExpressionStatement[302,342]
    expression: CallExpression[302,341]
      callee: MemberExpression[302,313]
        object: Identifier[302,309] name="console"
        property: Identifier[310,313] name="log"
      arguments: MemberExpression[314,340]
        object: NewExpression[314,331]
          callee: Identifier[318,325] name="Service"
          arguments: Literal[326,330] raw="null"
        property: Identifier[332,340] name="callback"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function load(value) {
      return value + 1;
    }
    globalThis.Service = class {
      constructor(callback = load) {
        this.callback = callback;
      }
    };
  }
)();
const first = new Service();
const second = new Service();
console.log(first.callback === second.callback, first.callback(2));
console.log(new Service(null).callback);
```

## prints {"mode":"minify"}: code

```
(function(){function load(value){return value+1}globalThis.Service=class{constructor(callback=load){this.callback=callback}}})();const first=new Service;const second=new Service;console.log(first.callback===second.callback,first.callback(2));console.log(new Service(null).callback);
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
function load(value){return value+1}globalThis.Service=class{constructor(callback=load){this.callback=callback}};const first=new Service,second=new Service;console.log(first.callback===second.callback,first.callback(2)),console.log(new Service(null).callback);
```

## prints {"mode":"copy"}: code

```
(function () {
    function load(value) { return value + 1; }
    globalThis.Service = class {
        constructor(callback = load) { this.callback = callback; }
    };
})();
const first = new Service();
const second = new Service();
console.log(first.callback === second.callback, first.callback(2));
console.log(new Service(null).callback);

```
