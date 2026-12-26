## tokenizes: tokens

```
var[0,3] name[4,16] =[17,18] name[19,24] .[24,25] name[25,34] .[34,35] name[35,39] ;[39,40] var[41,44] name[45,51] ;[51,52] try[53,56] {[57,58] name[60,65] .[65,66] name[66,75] .[75,76] name[76,80] =[81,82] function[83,91] ([91,92] name[92,101] )[101,102] {[103,104] return[107,113] string[114,123|115,122]="custom:" +/-[124,125] this[126,130] .[130,131] name[131,137] +/-[138,139] string[140,143|141,142]=":" +/-[144,145] name[146,158] .[158,159] name[159,163] ([163,164] this[164,168] ,[168,169] name[170,179] )[179,180] ;[180,181] }[183,184] ;[184,185] name[187,193] =[194,195] [[196,197] name[197,204] ([204,205] )[205,206] ,[206,207] string[208,213|209,212]="foo" ,[213,214] num[215,216] ,[216,217] num[218,219] ,[219,220] num[221,222] ,[222,223] string[224,229|225,228]="bar" ][229,230] .[230,231] name[231,235] ([235,236] string[236,238|237,237]="" )[238,239] ;[239,240] }[241,242] finally[243,250] {[251,252] name[253,258] .[258,259] name[259,268] .[268,269] name[269,273] =[274,275] name[276,288] ;[288,289] }[290,291] name[292,299] .[299,300] name[300,303] ([303,304] name[304,310] )[310,311] ;[311,312] end=313
```

## parses: tree

```
Program[0,313] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="var"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,16] name="originalJoin"
      init: MemberExpression[19,39]
        object: MemberExpression[19,34]
          object: Identifier[19,24] name="Array"
          property: Identifier[25,34] name="prototype"
        property: Identifier[35,39] name="join"
  body[1]: VariableDeclaration[41,52] kind="var"
    declarations: VariableDeclarator[45,51]
      id: Identifier[45,51] name="result"
  body[2]: TryStatement[53,291]
    block: BlockStatement[57,242]
      body[0]: ExpressionStatement[60,185]
        expression: AssignmentExpression[60,184] operator="="
          left: MemberExpression[60,80]
            object: MemberExpression[60,75]
              object: Identifier[60,65] name="Array"
              property: Identifier[66,75] name="prototype"
            property: Identifier[76,80] name="join"
          right: FunctionExpression[83,184]
            params: Identifier[92,101] name="separator"
            body: BlockStatement[103,184]
              body: ReturnStatement[107,181]
                argument: BinaryExpression[114,180] operator="+"
                  left: BinaryExpression[114,143] operator="+"
                    left: BinaryExpression[114,137] operator="+"
                      left: Literal[114,123] value="custom:" raw="\"custom:\""
                      right: MemberExpression[126,137]
                        object: ThisExpression[126,130]
                        property: Identifier[131,137] name="length"
                    right: Literal[140,143] value=":" raw="\":\""
                  right: CallExpression[146,180]
                    callee: MemberExpression[146,163]
                      object: Identifier[146,158] name="originalJoin"
                      property: Identifier[159,163] name="call"
                    arguments[0]: ThisExpression[164,168]
                    arguments[1]: Identifier[170,179] name="separator"
      body[1]: ExpressionStatement[187,240]
        expression: AssignmentExpression[187,239] operator="="
          left: Identifier[187,193] name="result"
          right: CallExpression[196,239]
            callee: MemberExpression[196,235]
              object: ArrayExpression[196,230]
                elements[0]: CallExpression[197,206]
                  callee: Identifier[197,204] name="unknown"
                elements[1]: Literal[208,213] value="foo" raw="\"foo\""
                elements[2]: Literal[215,216] value=1 raw="1"
                elements[3]: Literal[218,219] value=2 raw="2"
                elements[4]: Literal[221,222] value=3 raw="3"
                elements[5]: Literal[224,229] value="bar" raw="\"bar\""
              property: Identifier[231,235] name="join"
            arguments: Literal[236,238] raw="\"\""
    finalizer: BlockStatement[251,291]
      body: ExpressionStatement[253,289]
        expression: AssignmentExpression[253,288] operator="="
          left: MemberExpression[253,273]
            object: MemberExpression[253,268]
              object: Identifier[253,258] name="Array"
              property: Identifier[259,268] name="prototype"
            property: Identifier[269,273] name="join"
          right: Identifier[276,288] name="originalJoin"
  body[3]: ExpressionStatement[292,312]
    expression: CallExpression[292,311]
      callee: MemberExpression[292,303]
        object: Identifier[292,299] name="console"
        property: Identifier[300,303] name="log"
      arguments: Identifier[304,310] name="result"
```

## prints {"mode":"beautify"}: code

```
var originalJoin = Array.prototype.join;
var result;
try {
  Array.prototype.join = function (separator) {
    return "custom:" + this.length + ":" + originalJoin.call(this, separator);
  };
  result = [unknown(), "foo", 1, 2, 3, "bar"].join("");
} finally {
  Array.prototype.join = originalJoin;
}
console.log(result);
```

## prints {"mode":"minify"}: code

```
var originalJoin=Array.prototype.join;var result;try{Array.prototype.join=function(separator){return"custom:"+this.length+":"+originalJoin.call(this,separator)};result=[unknown(),"foo",1,2,3,"bar"].join("")}finally{Array.prototype.join=originalJoin}console.log(result);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var originalJoin=Array.prototype.join,result;try{Array.prototype.join=function(separator){return"custom:"+this.length+":"+originalJoin.call(this,separator)},result=[unknown(),"foo",1,2,3,"bar"].join("")}finally{Array.prototype.join=originalJoin}console.log(result);
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
var originalJoin=Array.prototype.join,result;try{Array.prototype.join=function(separator){return"custom:"+this.length+":"+originalJoin.call(this,separator)},result=[unknown(),"foo",1,2,3,"bar"].join("")}finally{Array.prototype.join=originalJoin}console.log(result);
```

## prints {"mode":"copy"}: code

```
var originalJoin = Array.prototype.join;
var result;
try {
	Array.prototype.join = function(separator) {
		return "custom:" + this.length + ":" + originalJoin.call(this, separator);
	};
	result = [unknown(), "foo", 1, 2, 3, "bar"].join("");
} finally { Array.prototype.join = originalJoin; }
console.log(result);

```
