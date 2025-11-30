import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { setError } from '../../state/shared.action';
import { AppSharedState } from 'src/app/state/app.state';

@Component({
  selector: 'app-toaster',
  templateUrl: './toaster.component.html',
  styleUrls: ['./toaster.component.css']
})
export class ToasterComponent {

  @Input() error :string = '';
  
  constructor(private store:Store<AppSharedState>){}

  ngOnInit():void{
    setTimeout(() => {
      this.store.dispatch(setError({message: ''}));
    }, 5000);
  }

}
