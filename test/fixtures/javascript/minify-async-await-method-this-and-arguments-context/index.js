var object={async p(value){return await this.offset+arguments[0]}};object.p.call({offset:2},3).then(value=>console.log(value));
