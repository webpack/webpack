## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] ([19,20] )[20,21] {[22,23] function[24,32] name[33,34] ([34,35] name[35,36] )[36,37] {[38,39] var[40,43] name[44,47] =[48,49] [[50,51] ][51,52] ;[52,53] for[54,57] ([58,59] name[59,62] name[63,64] =[65,66] num[67,68] ;[68,69] name[70,71] </>/<=/>=[72,73] name[74,75] .[75,76] name[76,82] ;[82,83] name[84,85] ++/--[85,87] )[87,88] {[89,90] name[91,94] name[95,96] =[97,98] name[99,100] [[100,101] name[101,102] ][102,103] ;[103,104] name[105,108] .[108,109] name[109,113] ([113,114] function[114,122] ([123,124] )[124,125] {[126,127] return[128,134] name[135,136] +/-[137,138] name[139,140] }[141,142] )[142,143] }[144,145] try[146,149] {[150,151] throw[152,157] name[158,161] }[162,163] catch[164,169] ([170,171] name[171,172] )[172,173] {[174,175] return[176,182] name[183,184] .[184,185] name[185,188] ([188,189] function[189,197] ([198,199] name[199,200] )[200,201] {[202,203] return[204,210] name[211,212] ([212,213] )[213,214] }[215,216] )[216,217] .[217,218] name[218,222] ([222,223] )[223,224] }[225,226] }[227,228] return[229,235] name[236,237] ([237,238] [[238,239] num[239,240] ,[240,241] num[242,243] ,[243,244] num[245,246] ][246,247] )[247,248] }[249,250] )[250,251] ([251,252] )[252,253] ;[253,254] end=254
```

## parses: tree

```
Program[0,254] sourceType="module"
  body: ExpressionStatement[0,254]
    expression: AssignmentExpression[0,253] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,253]
        callee: FunctionExpression[10,250]
          body: BlockStatement[22,250]
            body[0]: FunctionDeclaration[24,228]
              id: Identifier[33,34] name="w"
              params: Identifier[35,36] name="p"
              body: BlockStatement[38,228]
                body[0]: VariableDeclaration[40,53] kind="var"
                  declarations: VariableDeclarator[44,52]
                    id: Identifier[44,47] name="acc"
                    init: ArrayExpression[50,52]
                body[1]: ForStatement[54,145]
                  init: VariableDeclaration[59,68] kind="let"
                    declarations: VariableDeclarator[63,68]
                      id: Identifier[63,64] name="i"
                      init: Literal[67,68] value=0 raw="0"
                  test: BinaryExpression[70,82] operator="<"
                    left: Identifier[70,71] name="i"
                    right: MemberExpression[74,82]
                      object: Identifier[74,75] name="p"
                      property: Identifier[76,82] name="length"
                  update: UpdateExpression[84,87] operator="++"
                    argument: Identifier[84,85] name="i"
                  body: BlockStatement[89,145]
                    body[0]: VariableDeclaration[91,104] kind="let"
                      declarations: VariableDeclarator[95,103]
                        id: Identifier[95,96] name="v"
                        init: MemberExpression[99,103] computed
                          object: Identifier[99,100] name="p"
                          property: Identifier[101,102] name="i"
                    body[1]: ExpressionStatement[105,143]
                      expression: CallExpression[105,143]
                        callee: MemberExpression[105,113]
                          object: Identifier[105,108] name="acc"
                          property: Identifier[109,113] name="push"
                        arguments: FunctionExpression[114,142]
                          body: BlockStatement[126,142]
                            body: ReturnStatement[128,140]
                              argument: BinaryExpression[135,140] operator="+"
                                left: Identifier[135,136] name="v"
                                right: Identifier[139,140] name="i"
                body[2]: TryStatement[146,226]
                  block: BlockStatement[150,163]
                    body: ThrowStatement[152,161]
                      argument: Identifier[158,161] name="acc"
                  handler: CatchClause[164,226]
                    param: Identifier[171,172] name="z"
                    body: BlockStatement[174,226]
                      body: ReturnStatement[176,224]
                        argument: CallExpression[183,224]
                          callee: MemberExpression[183,222]
                            object: CallExpression[183,217]
                              callee: MemberExpression[183,188]
                                object: Identifier[183,184] name="z"
                                property: Identifier[185,188] name="map"
                              arguments: FunctionExpression[189,216]
                                params: Identifier[199,200] name="f"
                                body: BlockStatement[202,216]
                                  body: ReturnStatement[204,214]
                                    argument: CallExpression[211,214]
                                      callee: Identifier[211,212] name="f"
                            property: Identifier[218,222] name="join"
            body[1]: ReturnStatement[229,248]
              argument: CallExpression[236,248]
                callee: Identifier[236,237] name="w"
                arguments: ArrayExpression[238,247]
                  elements[0]: Literal[239,240] value=3 raw="3"
                  elements[1]: Literal[242,243] value=4 raw="4"
                  elements[2]: Literal[245,246] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
result =
  function() {
    function w(p) {
      var acc = [];
      for (let i = 0; i < p.length; i++) {
        let v = p[i];
        acc.push(
          function() {
            return v + i;
          }
        );
      }
      try {
        throw acc;
      } catch (z) {
        return z.map(
          function(f) {
            return f();
          }
        )
          .join();
      }
    }
    return w([3, 4, 5]);
  }();
```

## prints {"mode":"minify"}: code

```
result=function(){function w(p){var acc=[];for(let i=0;i<p.length;i++){let v=p[i];acc.push(function(){return v+i})}try{throw acc}catch(z){return z.map(function(f){return f()}).join()}}return w([3,4,5])}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=function(){function t(t){var n=[];for(let r=0;r<t.length;r++){let c=t[r];n.push(function(){return c+r})}try{throw n}catch(r){return r.map(function(t){return t()}).join()}}return t([3,4,5])}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=function(){function t(t){var n=[];for(let c=0;c<t.length;c++){let r=t[c];n.push(function(){return r+c})}try{throw n}catch(r){return r.map(function(t){return t()}).join()}}return t([3,4,5])}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=function(){function t(t){var n=[];for(let c=0;c<t.length;c++){let r=t[c];n.push(function(){return r+c})}try{throw n}catch(r){return r.map(function(t){return t()}).join()}}return t([3,4,5])}();
```

## prints {"mode":"copy"}: code

```
result = (function () { function w(p) { var acc = []; for (let i = 0; i < p.length; i++) { let v = p[i]; acc.push(function () { return v + i }) } try { throw acc } catch (z) { return z.map(function (f) { return f() }).join() } } return w([3, 4, 5]) })();
```
